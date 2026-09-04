import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useClerk, useUser } from "@clerk/react";
import {
  ArrowLeft,
  ArrowLeftIcon,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle,
  ExternalLink,
  Eye,
  MapPin,
  MessageSquare,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { dummyListings, getProfileLink, platformIcons } from "../assets/assets";
import ChatModal from "../components/ChatModal";

const formatDate = (value) => {
  if (!value) return "Recently";
  return new Date(value).toLocaleDateString("en-GB");
};

const ListingsDetails = () => {
  const { listingId } = useParams();
  const navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const listing = dummyListings.find((item) => item.id === listingId);
  const [imageIndex, setImageIndex] = useState(0);
  const [showChat, setShowChat] = useState(false);

  if (!listing) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-20 text-center text-slate-500">
        Listing not found.
      </div>
    );
  }

  const isOwner = user?.id === listing.ownerId;
  const canChat = !isOwner;
  const canPurchase =
    !isOwner && listing.status === "active" && listing.isCredentialVerified;
  const profileLink = getProfileLink(listing.platform, listing.username);
  const images = listing.images?.length ? listing.images : [];
  const sellerName = listing.owner?.name || "Profile seller";
  const sellerEmail = listing.owner?.email || "Contact seller";

  const requireAuth = (action) => {
    if (!user) {
      openSignIn();
      return;
    }
    action();
  };

  const purchaseListing = () => navigate("/my-orders");

  return (
    <main className="max-w-6xl mx-auto px-6 pb-16">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 py-8 text-slate-500 hover:text-slate-800"
      >
        <ArrowLeftIcon className="size-4" />
        Go to Previous Page
      </button>

      <div className="grid lg:grid-cols-[minmax(0,2fr)_385px] gap-10 items-start">
        <div className="space-y-5">
          <section className="border border-slate-200 rounded-xl p-7 flex items-center justify-between gap-6">
            <div className="flex items-center gap-5 min-w-0">
              <div className="shrink-0">{platformIcons[listing.platform]}</div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-semibold text-slate-900 truncate">
                    {listing.title}
                  </h1>
                  {profileLink && (
                    <a
                      href={profileLink}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Open social profile"
                    >
                      <ExternalLink className="size-4 text-slate-500 shrink-0" />
                    </a>
                  )}
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  @{listing.username} <span className="mx-1">•</span>{" "}
                  {listing.platform}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {listing.verified && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-1 text-xs text-indigo-600">
                      <CheckCircle className="size-3" /> Verified
                    </span>
                  )}
                  {listing.monetized && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs text-emerald-600">
                      <span>$</span> Monetized
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-2xl font-semibold text-slate-900">
                ${listing.price.toLocaleString()}
              </div>
              <div className="text-xs text-slate-500 mt-1">USD</div>
            </div>
          </section>

          {images.length > 0 && (
            <section className="border border-slate-200 rounded-xl overflow-hidden">
              <h2 className="font-semibold text-slate-900 px-4 py-5">
                Screenshots &amp; Proof
              </h2>
              <div className="relative aspect-[16/9] bg-slate-100">
                <img
                  src={images[imageIndex]}
                  alt={`${listing.title} proof ${imageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setImageIndex(
                          (imageIndex - 1 + images.length) % images.length,
                        )
                      }
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-3 text-slate-600 shadow"
                    >
                      <ArrowLeft className="size-4" />
                    </button>
                    <button
                      onClick={() =>
                        setImageIndex((imageIndex + 1) % images.length)
                      }
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-3 text-slate-600 shadow"
                    >
                      <ArrowRight className="size-4" />
                    </button>
                  </>
                )}
              </div>
            </section>
          )}

          <section className="border border-slate-200 rounded-xl overflow-hidden">
            <h2 className="font-semibold text-slate-900 px-4 py-5 border-b border-slate-100">
              Account Metrics
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 p-6 text-center">
              <Metric
                icon={<Users />}
                value={listing.followers_count.toLocaleString()}
                label="Followers"
              />
              <Metric
                icon={<TrendingUp />}
                value={`${listing.engagement_rate}%`}
                label="Engagement"
              />
              <Metric
                icon={<Eye />}
                value={listing.monthly_views.toLocaleString()}
                label="Monthly Views"
              />
              <Metric
                icon={<CalendarDays />}
                value={formatDate(listing.createdAt)}
                label="Listed"
              />
            </div>
          </section>

          <InfoSection title="Description">
            <p className="text-slate-500 leading-7">{listing.description}</p>
          </InfoSection>
          <InfoSection title="Additional Details">
            <div className="grid sm:grid-cols-2 gap-y-7 gap-x-12">
              <Detail label="Niche" value={listing.niche} />
              <Detail
                label="Primary Country"
                value={
                  <>
                    <MapPin className="inline size-4 text-slate-400 mr-1" />
                    {listing.country}
                  </>
                }
              />
              <Detail
                label="Audience Age"
                value={`${listing.age_range} years`}
              />
              <Detail
                label="Platform Verified"
                value={listing.isCredentialVerified ? "Yes" : "No"}
              />
              <Detail
                label="Monetization"
                value={listing.monetized ? "Enabled" : "Not enabled"}
              />
              <Detail label="Status" value={listing.status} />
            </div>
          </InfoSection>
        </div>

        <aside className="border border-slate-200 rounded-xl p-6 lg:sticky lg:top-24">
          <h2 className="font-semibold text-slate-900 mb-5">
            Seller Information
          </h2>
          <div className="flex items-center gap-3 mb-4">
            <div className="size-11 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 text-white flex items-center justify-center text-lg">
              {sellerName.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-slate-900">{sellerName}</p>
              <p className="text-sm text-slate-500 truncate">{sellerEmail}</p>
            </div>
          </div>
          <p className="text-sm text-slate-500 mb-5">
            Member Since {formatDate(listing.owner?.createdAt)}
          </p>
          {canChat && (
            <button
              onClick={() => requireAuth(() => setShowChat(true))}
              className="w-full flex items-center justify-center gap-2 bg-[#5138ee] hover:bg-[#432bd7] text-white rounded-lg py-3 font-medium transition"
            >
              <MessageSquare className="size-4" /> Chat
            </button>
          )}
          {canPurchase && (
            <button
              onClick={() => requireAuth(purchaseListing)}
              className="w-full flex items-center justify-center gap-2 bg-fuchsia-600 hover:bg-fuchsia-700 text-white rounded-lg py-3 mt-2 font-medium transition"
            >
              <ShoppingBag className="size-4" /> Purchase
            </button>
          )}
          {!canPurchase && canChat && (
            <p className="text-xs text-slate-400 mt-4 text-center">
              Purchase is available after platform verification.
            </p>
          )}
          {isOwner && (
            <div className="flex items-center justify-center gap-2 text-sm text-slate-500 mt-4">
              <Check className="size-4" /> This is your listing
            </div>
          )}
        </aside>
      </div>
      {showChat && (
        <ChatModal listing={listing} onClose={() => setShowChat(false)} />
      )}
    </main>
  );
};

const Metric = ({ icon, value, label }) => (
  <div>
    <div className="flex justify-center text-slate-400 mb-2 [&>svg]:size-5">
      {icon}
    </div>
    <div className="text-lg font-semibold text-slate-900">{value}</div>
    <div className="text-xs text-slate-500 mt-1">{label}</div>
  </div>
);
const InfoSection = ({ title, children }) => (
  <section className="border border-slate-200 rounded-xl overflow-hidden">
    <h2 className="font-semibold text-slate-900 px-4 py-5 border-b border-slate-100">
      {title}
    </h2>
    <div className="p-4">{children}</div>
  </section>
);
const Detail = ({ label, value }) => (
  <div>
    <p className="text-sm text-slate-500">{label}</p>
    <p className="font-medium text-slate-900 capitalize mt-1">{value}</p>
  </div>
);

export default ListingsDetails;
