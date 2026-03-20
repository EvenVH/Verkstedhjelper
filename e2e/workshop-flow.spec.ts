import { createClient } from "@supabase/supabase-js";
import { expect, test } from "@playwright/test";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const testEmail = process.env.E2E_TEST_EMAIL;
const canRun = Boolean(supabaseUrl && publishableKey && serviceRoleKey && testEmail);

const uniqueSuffix = Date.now().toString();
const registrationNumber = `TEST-${uniqueSuffix.slice(-4)}`;
const vehicleMake = "Toyota";
const vehicleModel = `Hiace-${uniqueSuffix.slice(-3)}`;
const jobTitle = `Bytt olje ${uniqueSuffix.slice(-3)}`;

async function getAdminClient() {
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Missing Supabase admin configuration for e2e tests.");
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

test.describe("verkstedflyt", () => {
  test.skip(!canRun, "Set Supabase env vars and E2E_TEST_EMAIL to run e2e tests.");

  test.beforeAll(async () => {
    const admin = await getAdminClient();
    const { error } = await admin.auth.admin.createUser({
      email: testEmail!,
      email_confirm: true,
    });

    if (error && !error.message.toLowerCase().includes("already")) {
      throw error;
    }
  });

  test("kan logge inn, opprette bil og opprette jobb", async ({ page }) => {
    const admin = await getAdminClient();
    const { data, error } = await admin.auth.admin.generateLink({
      type: "magiclink",
      email: testEmail!,
      options: {
        redirectTo: "http://127.0.0.1:3000/auth/callback",
      },
    });

    if (error || !data.properties.action_link) {
      throw error ?? new Error("Failed to generate magic link for e2e test.");
    }

    await page.goto(data.properties.action_link);
    await expect(page).toHaveURL(/\/biler/);

    await page.getByLabel("Reg.nr.").fill(registrationNumber);
    await page.getByLabel("Merke").fill(vehicleMake);
    await page.getByLabel("Modell").fill(vehicleModel);
    await page.getByRole("button", { name: "Lagre bil" }).click();

    await expect(page).toHaveURL(/\/biler\//);
    await expect(page.getByText(registrationNumber)).toBeVisible();

    await page.getByLabel("Tittel").fill(jobTitle);
    await page.getByRole("button", { name: "Lagre jobb" }).click();

    await expect(page.getByText(jobTitle)).toBeVisible();
    await expect(page.getByText("Jobben er lagt til.")).toBeVisible();
  });
});
