import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Archive,
  CheckCircle,
  DollarSign,
  Edit3,
  Eye,
  EyeOff,
  LockKeyhole,
  Plus,
  ShoppingBag,
  Star,
  Trash2,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { dummyListings, platformIcons } from "../assets/assets";

const money = (value) => `$${value.toLocaleString()}`;
const storageKey = "marketplace-listings";
const getStoredListings = () => {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || dummyListings;
  } catch {
    return dummyListings;
  }
};

const MyListings = () => {
  const navigate = useNavigate();
  const [listings, setListings] = useState(getStoredListings());
  const [hiddenListings, setHiddenListings] = useState([]);

  const stats = useMemo(
    () => ({
      total: listings.length,
      active: listings.filter((listing) => listing.status === "active").length,
      sold: listings.filter((listing) => listing.status === "sold").length,
      value: listings.reduce((total, listing) => total + listing.price, 0),
    }),
    [listings],
  );

  const removeListing = (listingId) =>
    setListings((current) => {
      const nextListings = current.filter(
        (listing) => listing.id !== listingId,
      );
      localStorage.setItem(storageKey, JSON.stringify(nextListings));
      return nextListings;
    });
  const toggleVisibility = (listingId) =>
    setHiddenListings((current) =>
      current.includes(listingId)
        ? current.filter((id) => id !== listingId)
        : [...current, listingId],
    );

  return (
    <main className="max-w-5xl mx-auto px-6 pb-16">
      <header className="flex items-start justify-between gap-5 py-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">My Listings</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your social media account listings
          </p>
        </div>
        <button
          onClick={() => navigate("/create-listing")}
          className="inline-flex items-center gap-2 rounded-md bg-[#5138ee] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#432bd7]"
        >
          <Plus className="size-4" /> New Listing
        </button>
      </header>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Total Listings"
          value={stats.total}
          icon={<Eye />}
          tone="indigo"
        />
        <StatCard
          label="Active Listings"
          value={stats.active}
          icon={<CheckCircle />}
          tone="green"
        />
        <StatCard
          label="Sold"
          value={stats.sold}
          icon={<TrendingUp />}
          tone="blue"
        />
        <StatCard
          label="Total Value"
          value={money(stats.value)}
          icon={<DollarSign />}
          tone="yellow"
        />
      </section>

      <section className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 p-4 sm:grid-cols-3">
        <Balance label="Earned" value="$0.00" icon={<Wallet />} />
        <Balance label="Withdrawn" value="$0.00" icon={<Archive />} />
        <Balance label="Available" value="$0.00" icon={<DollarSign />} />
      </section>

      {listings.length === 0 ? (
        <EmptyState onCreate={() => navigate("/create-listing")} />
      ) : (
        <section className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ListingItem
              key={listing.id}
              listing={listing}
              hidden={hiddenListings.includes(listing.id)}
              onEdit={() => navigate(`/edit-listing/${listing.id}`)}
              onDelete={() => removeListing(listing.id)}
              onToggleVisibility={() => toggleVisibility(listing.id)}
              onView={() => navigate(`/listing/${listing.id}`)}
            />
          ))}
        </section>
      )}
    </main>
  );
};

const StatCard = ({ label, value, icon, tone }) => {
  const tones = {
    indigo: "bg-indigo-100 text-indigo-500",
    green: "bg-emerald-100 text-emerald-500",
    blue: "bg-blue-100 text-blue-500",
    yellow: "bg-amber-100 text-amber-500",
  };
  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-200 p-4">
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="mt-1 text-lg font-semibold text-slate-800">{value}</p>
      </div>
      <div
        className={`flex size-9 items-center justify-center rounded-full ${tones[tone]} [&>svg]:size-4`}
      >
        {icon}
      </div>
    </div>
  );
};

const Balance = ({ label, value, icon }) => (
  <div className="flex items-center justify-between rounded-lg border border-slate-100 px-4 py-3 text-sm">
    <span className="flex items-center gap-2 text-slate-600">
      <span className="text-slate-500 [&>svg]:size-4">{icon}</span>
      {label}
    </span>
    <strong className="font-medium text-slate-700">{value}</strong>
  </div>
);

const ListingItem = ({
  listing,
  hidden,
  onEdit,
  onDelete,
  onToggleVisibility,
  onView,
}) => (
  <article
    className={`rounded-lg border border-slate-200 bg-white p-4 transition hover:shadow-sm ${hidden ? "opacity-60" : ""}`}
  >
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 items-start gap-3">
        <div className="shrink-0">{platformIcons[listing.platform]}</div>
        <div className="min-w-0">
          <h2 className="line-clamp-2 text-sm font-semibold leading-5 text-slate-900">
            {listing.title}
          </h2>
          <p className="mt-1 truncate text-xs text-slate-500">
            @{listing.username}
          </p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1 text-slate-400">
        <LockKeyhole className="size-3.5" />
        {listing.featured && (
          <Star className="size-4 fill-amber-400 text-amber-400" />
        )}
      </div>
    </div>
    <div className="mt-4 grid grid-cols-2 gap-y-2 text-[11px] text-slate-500">
      <span className="flex items-center gap-1">
        <Users className="size-3" />
        {(listing.followers_count / 1000).toFixed(1)}K followers
      </span>
      <Status status={listing.status} />
      <span className="flex items-center gap-1">
        <TrendingUp className="size-3" />
        {listing.engagement_rate}% engagement
      </span>
    </div>
    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
      <strong className="text-lg text-slate-800">{money(listing.price)}</strong>
      <div className="flex items-center gap-1">
        <IconButton label="View listing" onClick={onView}>
          <Eye className="size-3.5" />
        </IconButton>
        <IconButton label="Edit listing" onClick={onEdit}>
          <Edit3 className="size-3.5" />
        </IconButton>
        <IconButton
          label={hidden ? "Show listing" : "Hide listing"}
          onClick={onToggleVisibility}
        >
          {hidden ? (
            <Eye className="size-3.5" />
          ) : (
            <EyeOff className="size-3.5" />
          )}
        </IconButton>
        <IconButton label="Delete listing" onClick={onDelete}>
          <Trash2 className="size-3.5" />
        </IconButton>
      </div>
    </div>
  </article>
);

const Status = ({ status }) => (
  <span
    className={`flex items-center justify-end gap-1 capitalize ${status === "active" ? "text-emerald-600" : status === "sold" ? "text-indigo-600" : "text-slate-500"}`}
  >
    <CheckCircle className="size-3" />
    {status}
  </span>
);
const IconButton = ({ label, onClick, children }) => (
  <button
    aria-label={label}
    title={label}
    onClick={onClick}
    className="rounded-md border border-slate-200 p-1.5 text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
  >
    {children}
  </button>
);
const EmptyState = ({ onCreate }) => (
  <section className="mt-6 rounded-xl border border-dashed border-slate-300 py-20 text-center">
    <ShoppingBag className="mx-auto size-8 text-slate-300" />
    <h2 className="mt-3 font-semibold text-slate-800">No listings yet</h2>
    <p className="mt-1 text-sm text-slate-500">
      Start by creating your first listing
    </p>
    <button
      onClick={onCreate}
      className="mt-5 rounded-md bg-[#5138ee] px-4 py-2 text-sm font-medium text-white"
    >
      Create First Listing
    </button>
  </section>
);

export default MyListings;
