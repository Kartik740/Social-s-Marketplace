import { useState } from "react";
import { ImagePlus, Upload, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { dummyListings } from "../assets/assets";

const storageKey = "marketplace-listings";
const platforms = [
  "youtube",
  "instagram",
  "tiktok",
  "facebook",
  "twitter",
  "linkedin",
  "pinterest",
  "snapchat",
  "twitch",
  "discord",
];
const niches = [
  "lifestyle",
  "fitness",
  "food",
  "travel",
  "tech",
  "gaming",
  "fashion",
  "beauty",
  "business",
  "education",
  "entertainment",
  "music",
  "art",
  "sports",
  "health",
  "finance",
  "other",
];
const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "India",
  "Other",
];
const ageRanges = ["13-17", "18-24", "18-34", "25-34", "25-44", "35-54", "55+"];

const blankForm = {
  title: "",
  platform: "",
  username: "",
  niche: "",
  followers_count: "",
  engagement_rate: "",
  monthly_views: "",
  country: "",
  age_range: "",
  price: "",
  description: "",
  verified: false,
  monetized: false,
  images: [],
};

const getStoredListings = () => {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || dummyListings;
  } catch {
    return dummyListings;
  }
};

const ManageListings = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const existingListing = id
    ? getStoredListings().find((listing) => listing.id === id)
    : null;
  const [form, setForm] = useState(
    existingListing ? { ...blankForm, ...existingListing } : blankForm,
  );
  const [error, setError] = useState("");

  const updateField = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));

  const addImages = (event) => {
    const files = Array.from(event.target.files || []).slice(
      0,
      4 - form.images.length,
    );
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () =>
        updateField("images", [...form.images, reader.result]);
      reader.readAsDataURL(file);
    });
    event.target.value = "";
  };

  const submitForm = (event) => {
    event.preventDefault();
    if (
      !form.title ||
      !form.platform ||
      !form.username ||
      !form.niche ||
      !form.price ||
      !form.description
    ) {
      setError("Complete all required fields before creating the listing.");
      return;
    }
    const listings = getStoredListings();
    const listing = {
      ...form,
      id: id || `listing_${Date.now()}`,
      ownerId: existingListing?.ownerId || "user_1",
      followers_count: Number(form.followers_count) || 0,
      engagement_rate: Number(form.engagement_rate) || 0,
      monthly_views: Number(form.monthly_views) || 0,
      price: Number(form.price),
      status: existingListing?.status || "pending",
      featured: existingListing?.featured || false,
      monetized: Boolean(form.monetized),
      verified: Boolean(form.verified),
      isCredentialVerified: Boolean(form.verified),
      isCredentialSubmitted: Boolean(form.verified),
      country: form.country || "Not specified",
      age_range: form.age_range || "Not specified",
      createdAt: existingListing?.createdAt || new Date().toISOString(),
    };
    const nextListings = id
      ? listings.map((item) =>
          item.id === id ? { ...item, ...listing } : item,
        )
      : [...listings, listing];
    localStorage.setItem(storageKey, JSON.stringify(nextListings));
    navigate("/my-listings");
  };

  return (
    <main className="max-w-3xl mx-auto px-6 pb-16">
      <header className="py-8">
        <h1 className="text-2xl font-semibold text-slate-900">
          {id ? "Edit Listing" : "List Your Account"}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Create a mock listing to display your account info
        </p>
      </header>
      <form onSubmit={submitForm} className="space-y-5">
        <FormSection title="Basic Information">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Listing Title" required>
              <input
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                placeholder="e.g. Premium Instagram Account"
                required
              />
            </Field>
            <Field label="Platform" required>
              <select
                value={form.platform}
                onChange={(e) => updateField("platform", e.target.value)}
                required
              >
                <option value="">Select...</option>
                {platforms.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Username/Handle" required>
              <input
                value={form.username}
                onChange={(e) => updateField("username", e.target.value)}
                placeholder="@username"
                required
              />
            </Field>
            <Field label="Niche/Category" required>
              <select
                value={form.niche}
                onChange={(e) => updateField("niche", e.target.value)}
                required
              >
                <option value="">Select...</option>
                {niches.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </FormSection>
        <FormSection title="Account Metrics">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Followers Count" required>
              <input
                type="number"
                min="0"
                value={form.followers_count}
                onChange={(e) => updateField("followers_count", e.target.value)}
                placeholder="10000"
                required
              />
            </Field>
            <Field label="Engagement Rate (%)">
              <input
                type="number"
                min="0"
                step="0.1"
                value={form.engagement_rate}
                onChange={(e) => updateField("engagement_rate", e.target.value)}
                placeholder="4"
              />
            </Field>
            <Field label="Monthly Views/Impressions">
              <input
                type="number"
                min="0"
                value={form.monthly_views}
                onChange={(e) => updateField("monthly_views", e.target.value)}
                placeholder="100000"
              />
            </Field>
            <Field label="Primary Audience Country">
              <select
                value={form.country}
                onChange={(e) => updateField("country", e.target.value)}
              >
                <option value="">Select...</option>
                {countries.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
            <Field label="Primary Audience Age Range">
              <select
                value={form.age_range}
                onChange={(e) => updateField("age_range", e.target.value)}
              >
                <option value="">Select...</option>
                {ageRanges.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </Field>
          </div>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.verified}
                onChange={(e) => updateField("verified", e.target.checked)}
                className="size-4 accent-[#5138ee]"
              />{" "}
              Account is verified on the platform
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.monetized}
                onChange={(e) => updateField("monetized", e.target.checked)}
                className="size-4 accent-[#5138ee]"
              />{" "}
              Account is monetized
            </label>
          </div>
        </FormSection>
        <FormSection title="Pricing & Description">
          <Field label="Asking Price (USD)" required>
            <input
              type="number"
              min="1"
              value={form.price}
              onChange={(e) => updateField("price", e.target.value)}
              placeholder="2500.00"
              required
            />
          </Field>
          <Field label="Description" required>
            <textarea
              rows="5"
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Describe your account, audience, and what is included..."
              required
            />
          </Field>
        </FormSection>
        <FormSection title="Screenshots & Proof">
          <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 text-center hover:border-indigo-400">
            <Upload className="size-7 text-slate-400" />
            <span className="mt-2 text-sm font-medium text-slate-600">
              Choose files
            </span>
            <span className="mt-1 text-xs text-slate-400">
              Upload screenshots or proof of your account analytics
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={addImages}
              className="sr-only"
            />
          </label>
          {form.images.length > 0 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {form.images.map((image, index) => (
                <div
                  key={`${image}-${index}`}
                  className="relative aspect-square overflow-hidden rounded-lg bg-slate-100"
                >
                  <img
                    src={image}
                    alt={`Proof ${index + 1}`}
                    className="size-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label={`Remove proof ${index + 1}`}
                    onClick={() =>
                      updateField(
                        "images",
                        form.images.filter(
                          (_, imageIndex) => imageIndex !== index,
                        ),
                      )
                    }
                    className="absolute right-1 top-1 rounded-full bg-white p-1 text-slate-600 shadow"
                  >
                    <X className="size-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
            <ImagePlus className="size-3" /> Up to 4 images
          </p>
        </FormSection>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/my-listings")}
            className="rounded-md border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-md bg-[#5138ee] px-5 py-2 text-sm font-medium text-white hover:bg-[#432bd7]"
          >
            {id ? "Save Changes" : "Create Listing"}
          </button>
        </div>
      </form>
    </main>
  );
};

const FormSection = ({ title, children }) => (
  <section className="rounded-xl border border-slate-200 p-5">
    <h2 className="mb-4 text-sm font-semibold text-slate-800">{title}</h2>
    {children}
  </section>
);
const Field = ({ label, required, children }) => (
  <label className="mb-4 block text-xs font-medium text-slate-600 last:mb-0">
    {label}
    {required && <span className="text-red-500"> *</span>}
    <span className="mt-1.5 block [&>input]:w-full [&>input]:rounded-md [&>input]:border [&>input]:border-slate-300 [&>input]:px-3 [&>input]:py-2.5 [&>input]:text-sm [&>input]:font-normal [&>input]:outline-none [&>input]:focus:border-indigo-500 [&>select]:w-full [&>select]:rounded-md [&>select]:border [&>select]:border-slate-300 [&>select]:bg-white [&>select]:px-3 [&>select]:py-2.5 [&>select]:text-sm [&>select]:font-normal [&>select]:outline-none [&>select]:focus:border-indigo-500 [&>textarea]:w-full [&>textarea]:resize-y [&>textarea]:rounded-md [&>textarea]:border [&>textarea]:border-slate-300 [&>textarea]:px-3 [&>textarea]:py-2.5 [&>textarea]:text-sm [&>textarea]:font-normal [&>textarea]:outline-none [&>textarea]:focus:border-indigo-500">
      {children}
    </span>
  </label>
);

export default ManageListings;
