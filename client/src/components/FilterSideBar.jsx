import { X, ChevronDown, FilterIcon } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

const FilterSideBar = ({
  showFilterOnPhone,
  setShowFilterOnPhone,
  filters,
  setFilters,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = filters.search || searchParams.get("search") || "";
  const onChangeSearch = (e) => {
    const value = e.target.value;
    onFiltersChange({ search: value });
    const nextParams = new URLSearchParams(searchParams);
    if (value) nextParams.set("search", value);
    else nextParams.delete("search");
    setSearchParams(nextParams);
  };

  const [expandedSections, setExpandedSections] = useState({
    platform: true,
    niche: true,
    price: true,
    followers: true,
    status: true,
  });

  const handleToggleSection = (section) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const onFiltersChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const platforms = [
    { value: "youtube", label: "YouTube" },
    { value: "instagram", label: "Instagram" },
    { value: "tiktok", label: "TikTok" },
    { value: "facebook", label: "Facebook" },
    { value: "twitter", label: "Twitter" },
    { value: "linkedin", label: "LinkedIn" },
    { value: "twitch", label: "Twitch" },
    { value: "discord", label: "Discord" },
  ];

  const niches = [
    { value: "music", label: "Music" },
    { value: "tech", label: "Tech" },
    { value: "gaming", label: "Gaming" },
    { value: "fashion", label: "Fashion" },
    { value: "food", label: "Food" },
    { value: "travel", label: "Travel" },
    { value: "sports", label: "Sports" },
    { value: "education", label: "Education" },
    { value: "health", label: "Health" },
    { value: "business", label: "Business" },
    { value: "finance", label: "Finance" },
    { value: "crypto", label: "Crypto" },
  ];

  const followerOptions = [
    { value: 0, label: "Any amount" },
    { value: 10000, label: "10,000+ followers" },
    { value: 50000, label: "50,000+ followers" },
    { value: 100000, label: "100,000+ followers" },
    { value: 250000, label: "250,000+ followers" },
  ];

  const togglePlatform = (platform, checked) => {
    const selected = filters.platform || [];
    onFiltersChange({
      platform: checked
        ? [...selected, platform]
        : selected.filter((value) => value !== platform),
    });
  };

  return (
    <div
      className={`${showFilterOnPhone ? "max-sm:fixed" : "max-sm:hidden"} max-sm:inset-0 z-[100] max-sm:h-screen max-sm:overflow-y-auto
        bg-white rounded-lg shadow-sm border border-gray-200 h-fit sticky top-24 sm:w-[300px] sm:shrink-0`}
    >
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-700 font-medium ">
            <FilterIcon className="size-4" />
            <h3 className="font-semibold">Filters</h3>
          </div>
          <div className="flex items-center gap-2">
            <X
              onClick={() => setShowFilterOnPhone(false)}
              className="sm:hidden size-6 text-gray-500 hover:text-gray-700 p-1 hover:bg-gray-100 rounded transition-colors cursor-pointer"
            />
            <button
              onClick={() => setShowFilterOnPhone(false)}
              className="sm:hidden text-sm border text-gray-700 px-3 py-1 rounded"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
      <div className="p-4 space-y-6 sm:max-h-[calc(100vh-200px)] overflow-y-auto no-scrollbar">
        {/* Search Bar */}
        <div className="flex items-center justify-between">
          <input
            type="text"
            placeholder="Search by username, platform, niche..."
            className="w-full text-sm px-3 py-3 border border-gray-300 rounded-md outline-indigo-500"
            onChange={onChangeSearch}
            value={search}
          />
        </div>
        {/* Platform Filter */}
        <div>
          <button
            onClick={() => handleToggleSection("platform")}
            className="flex items-center justify-between w-full mb-3"
          >
            <label>Platform</label>
            <ChevronDown
              className={`size-4 transition-transform ${expandedSections.platform ? "rotate-180" : ""}`}
            />
          </button>
          {expandedSections.platform && (
            <div className="flex flex-col gap-2">
              {platforms.map((platform) => (
                <label
                  key={platform.value}
                  className="flex items-center gap-3 text-gray-700"
                >
                  <input
                    type="checkbox"
                    className="size-4 accent-[#5a4bfa]"
                    checked={
                      filters.platform?.includes(platform.value) || false
                    }
                    onChange={(e) =>
                      togglePlatform(platform.value, e.target.checked)
                    }
                  />
                  <span>{platform.label}</span>
                </label>
              ))}
            </div>
          )}
        </div>
        <div>
          <button
            onClick={() => handleToggleSection("price")}
            className="flex items-center justify-between w-full mb-4 font-medium"
          >
            <span>Price Range</span>
            <ChevronDown
              className={`size-4 transition-transform ${expandedSections.price ? "rotate-180" : ""}`}
            />
          </button>
          {expandedSections.price && (
            <>
              <input
                type="range"
                min="0"
                max="100000"
                step="500"
                value={filters.maxPrice}
                onChange={(e) =>
                  onFiltersChange({ maxPrice: Number(e.target.value) })
                }
                className="w-full accent-[#5a4bfa]"
              />
              <div className="flex justify-between mt-2 text-gray-500">
                <span>$0</span>
                <span>${filters.maxPrice.toLocaleString()}</span>
              </div>
            </>
          )}
        </div>
        <div>
          <button
            onClick={() => handleToggleSection("followers")}
            className="flex items-center justify-between w-full mb-3 font-medium"
          >
            <span>Minimum Followers</span>
            <ChevronDown
              className={`size-4 transition-transform ${expandedSections.followers ? "rotate-180" : ""}`}
            />
          </button>
          {expandedSections.followers && (
            <select
              value={filters.minFollowers}
              onChange={(e) =>
                onFiltersChange({ minFollowers: Number(e.target.value) })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-600 outline-indigo-500"
            >
              {followerOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
        </div>
        <div>
          <button
            onClick={() => handleToggleSection("niche")}
            className="flex items-center justify-between w-full mb-3 font-medium"
          >
            <span>Niche</span>
            <ChevronDown
              className={`size-4 transition-transform ${expandedSections.niche ? "rotate-180" : ""}`}
            />
          </button>
          {expandedSections.niche && (
            <select
              value={filters.niche || ""}
              onChange={(e) =>
                onFiltersChange({ niche: e.target.value || null })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-600 outline-indigo-500"
            >
              <option value="">All niches</option>
              {niches.map((niche) => (
                <option key={niche.value} value={niche.value}>
                  {niche.label}
                </option>
              ))}
            </select>
          )}
        </div>
        <div>
          <button
            onClick={() => handleToggleSection("status")}
            className="flex items-center justify-between w-full mb-3 font-medium"
          >
            <span>Account Status</span>
            <ChevronDown
              className={`size-4 transition-transform ${expandedSections.status ? "rotate-180" : ""}`}
            />
          </button>
          {expandedSections.status && (
            <div className="flex flex-col gap-3 text-gray-700">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="size-4 accent-[#5a4bfa]"
                  checked={filters.verified}
                  onChange={(e) =>
                    onFiltersChange({ verified: e.target.checked })
                  }
                />
                <span>Verified accounts only</span>
              </label>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="size-4 accent-[#5a4bfa]"
                  checked={filters.monetized}
                  onChange={(e) =>
                    onFiltersChange({ monetized: e.target.checked })
                  }
                />
                <span>Monetized accounts only</span>
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterSideBar;
