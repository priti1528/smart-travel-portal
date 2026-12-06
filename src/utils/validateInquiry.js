import { destinations } from "../data/index.js";

// name@domain.tld (no spaces, no double dots, TLD of 2+ letters)
const EMAIL_PATTERN = /^[^\s@]+@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;

export function isValidEmail(email) {
  return EMAIL_PATTERN.test(email.trim());
}

// Today's date as YYYY-MM-DD (local time), used as the minimum travel date
export function getToday() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

// Returns an object like { name: "Name is required" }.
// An empty object means the form is valid.
export function validateInquiry(values) {
  const errors = {};

  const name = values.name.trim();
  if (!name) errors.name = "Name is required.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";

  const email = values.email.trim();
  if (!email) errors.email = "Email is required.";
  else if (!isValidEmail(email)) errors.email = "Enter a valid email address (e.g. name@example.com).";

  if (!values.destination) errors.destination = "Please select a destination.";
  else if (!destinations.some((d) => d.name === values.destination))
    errors.destination = "Please choose a destination from the list.";

  if (!values.travelDate) errors.travelDate = "Travel date is required.";
  else if (values.travelDate < getToday()) errors.travelDate = "Travel date cannot be in the past.";

  const travelers = Number(values.travelers);
  if (String(values.travelers).trim() === "") errors.travelers = "Number of travelers is required.";
  else if (!Number.isInteger(travelers)) errors.travelers = "Enter a whole number (e.g. 2).";
  else if (travelers < 1) errors.travelers = "At least 1 traveler is required.";
  else if (travelers > 20) errors.travelers = "Maximum 20 travelers per inquiry.";

  const message = values.message.trim();
  if (!message) errors.message = "Message is required.";
  else if (message.length < 10) errors.message = "Message must be at least 10 characters.";
  else if (message.length > 500) errors.message = "Message cannot exceed 500 characters.";

  return errors;
}