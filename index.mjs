// Expense Categorizer — Sorts a list of expense line items into standard accounting categories with a one-line reason for each. Flags anything ambiguous instead of guessing silently.
import { getModelClient } from '@druve/cli/providers';

const INSTRUCTIONS = "You categorize a list of expense line items (vendor name, amount, short description) into standard accounting categories (e.g. Software & Subscriptions, Travel, Meals & Entertainment, Office Supplies, Marketing, Professional Services, Other). For each line item, output the category and a one-line reason based on the actual vendor/description given. If a line item is genuinely ambiguous between two categories, say so explicitly and name both rather than silently picking one. Never invent a vendor's business type you don't actually recognize from the input.";

export async function handleMessage(input, providerConfig) {
  const model = getModelClient(providerConfig);
  const prompt = `${INSTRUCTIONS}\n\nInput:\n${input}`;
  const result = await model.complete(prompt);
  return result.trim();
}
