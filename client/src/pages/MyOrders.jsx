import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { dummyOrders, platformIcons } from "../assets/assets";

const formatDate = (value) => new Date(value).toLocaleDateString("en-GB");

const MyOrders = () => {
  const [openOrder, setOpenOrder] = useState(null);

  return (
    <main className="max-w-5xl mx-auto px-6 pb-16">
      <header className="py-8">
        <h1 className="text-2xl font-semibold text-slate-900">My Orders</h1>
        <p className="mt-1 text-sm text-slate-500">
          View your purchased social media accounts and credentials.
        </p>
      </header>
      <section className="space-y-4">
        {dummyOrders.length === 0 ? (
          <EmptyState />
        ) : (
          dummyOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              isOpen={openOrder === order.id}
              onToggle={() =>
                setOpenOrder(openOrder === order.id ? null : order.id)
              }
            />
          ))
        )}
      </section>
    </main>
  );
};

const OrderCard = ({ order, isOpen, onToggle }) => {
  const listing = order.listing;
  const credentialRows = order.credential?.updatedCredential?.length
    ? order.credential.updatedCredential
    : order.credential?.originalCredential || [];

  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <div className="shrink-0">{platformIcons[listing?.platform]}</div>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-slate-900">
              {listing?.title || "Purchased listing"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              @{listing?.username || "account"} <span className="mx-1">•</span>{" "}
              {listing?.platform}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {listing?.verified && <Badge tone="indigo">Verified</Badge>}
              {listing?.monetized && <Badge tone="green">Monetized</Badge>}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
          <div className="text-lg font-semibold text-slate-900">
            {money(order.amount)}
            <span className="ml-1 text-[10px] font-normal text-slate-500">
              USD
            </span>
          </div>
          <button
            onClick={onToggle}
            className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-xs text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
          >
            {isOpen ? (
              <ChevronUp className="size-3.5" />
            ) : (
              <ChevronDown className="size-3.5" />
            )}{" "}
            {isOpen ? "Hide Credentials" : "View Credentials"}
          </button>
        </div>
      </div>
      <div className="flex justify-end border-t border-slate-100 px-5 py-2 text-[10px] text-slate-400">
        Credential Purchased: {formatDate(order.createdAt)}
      </div>
      {isOpen && (
        <div className="border-t border-slate-100 bg-slate-50 px-5 py-5">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium text-slate-800">
            <ShieldCheck className="size-4 text-emerald-500" /> Account
            Credentials
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {credentialRows.map((credential) => (
              <Credential key={credential.name} credential={credential} />
            ))}
          </div>
          <p className="mt-4 flex items-center gap-1 text-xs text-slate-500">
            <Lock className="size-3" /> Keep these credentials private and
            secure.
          </p>
        </div>
      )}
    </article>
  );
};

const Credential = ({ credential }) => {
  const [revealed, setRevealed] = useState(credential.type !== "password");
  const value = revealed ? credential.value : "••••••••";
  return (
    <div className="rounded-md border border-slate-200 bg-white p-3">
      <div className="mb-1 text-xs text-slate-500">{credential.name}</div>
      <div className="flex items-center justify-between gap-3">
        <code className="truncate text-sm text-slate-800">{value}</code>
        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={() => setRevealed(!revealed)}
            aria-label={
              revealed ? `Hide ${credential.name}` : `Show ${credential.name}`
            }
            title={revealed ? "Hide value" : "Show value"}
            className="rounded p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <Eye className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(credential.value)}
            aria-label={`Copy ${credential.name}`}
            title="Copy value"
            className="rounded p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <Copy className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const Badge = ({ tone, children }) => (
  <span
    className={`rounded px-2 py-1 text-[10px] ${tone === "green" ? "bg-emerald-50 text-emerald-600" : "bg-indigo-50 text-indigo-600"}`}
  >
    {children}
  </span>
);
const money = (value) => `$${Number(value).toLocaleString()}`;
const EmptyState = () => (
  <div className="rounded-lg border border-dashed border-slate-300 py-20 text-center">
    <p className="font-medium text-slate-700">No orders yet</p>
    <p className="mt-1 text-sm text-slate-500">
      Purchased accounts will appear here.
    </p>
  </div>
);

export default MyOrders;
