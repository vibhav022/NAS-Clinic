"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { DeleteConfirmModal } from "@/components/admin/DeleteConfirmModal";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import {
  ApiError,
  createAdminService,
  deleteAdminService,
  updateAdminService,
  type AdminServiceInfoRecord,
  type PublishStatus,
  type ServiceDestination,
  type ServiceDestinationMeta,
  type ServiceEntryType,
  type ServicePriceType,
} from "@/services";

interface ServicesInfoManagerTabProps {
  items: AdminServiceInfoRecord[];
  destinations: ServiceDestinationMeta[];
  onRefresh: () => Promise<void>;
  onUnauthorized: () => void;
}

const INPUT_CLASS =
  "w-full rounded-xl border border-[var(--color-border-hairline)] bg-white px-3.5 py-2.5 text-[14px] text-[var(--color-navy-deep)] focus:border-[var(--color-teal)] focus:outline-none";
const LABEL_CLASS =
  "mb-1.5 block font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--color-navy)]";

export function ServicesInfoManagerTab({
  items,
  destinations,
  onRefresh,
  onUnauthorized,
}: ServicesInfoManagerTabProps) {
  const [search, setSearch] = useState("");
  const [filterDestination, setFilterDestination] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<AdminServiceInfoRecord | null>(
    null
  );

  const [entryType, setEntryType] = useState<ServiceEntryType>("service");
  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDetails, setFullDetails] = useState("");
  const [destination, setDestination] =
    useState<ServiceDestination>("skin-aesthetics");
  const [priceType, setPriceType] = useState<ServicePriceType>("none");
  const [priceAmount, setPriceAmount] = useState("");
  const [order, setOrder] = useState("0");
  const [status, setStatus] = useState<PublishStatus>("published");
  const [imageAlt, setImageAlt] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [clearImage, setClearImage] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] =
    useState<AdminServiceInfoRecord | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function handleError(err: unknown, fallback: string) {
    if (err instanceof ApiError && err.status === 401) {
      onUnauthorized();
      return;
    }
    setError(err instanceof ApiError ? err.message : fallback);
  }

  function resetForm() {
    setEditingItem(null);
    setEntryType("service");
    setTitle("");
    setShortDescription("");
    setFullDetails("");
    setDestination("skin-aesthetics");
    setPriceType("none");
    setPriceAmount("");
    setOrder("0");
    setStatus("published");
    setImageAlt("");
    setFile(null);
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setClearImage(false);
  }

  function openNewForm() {
    resetForm();
    setError(null);
    setNotice(null);
    setShowForm(true);
  }

  function openEditForm(item: AdminServiceInfoRecord) {
    resetForm();
    setEditingItem(item);
    setEntryType(item.entryType);
    setTitle(item.title);
    setShortDescription(item.shortDescription);
    setFullDetails(item.fullDetails);
    setDestination(item.destination);
    setPriceType(item.priceType);
    setPriceAmount(item.priceAmount !== null ? String(item.priceAmount) : "");
    setOrder(String(item.order));
    setStatus(item.status);
    setImageAlt(item.imageAlt);
    setPreviewUrl(item.imageUrl || null);
    setError(null);
    setNotice(null);
    setShowForm(true);
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null;
    setFile(selected);
    setClearImage(false);
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(selected ? URL.createObjectURL(selected) : editingItem?.imageUrl || null);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setNotice(null);

    const formData = new FormData();
    formData.append("entryType", entryType);
    formData.append("title", title.trim());
    formData.append("shortDescription", shortDescription.trim());
    formData.append("fullDetails", fullDetails.trim());
    formData.append("destination", destination);
    formData.append("priceType", entryType === "info" ? "none" : priceType);
    formData.append("priceAmount", entryType === "info" ? "" : priceAmount.trim());
    formData.append("order", order.trim() || "0");
    formData.append("status", status);
    formData.append("imageAlt", imageAlt.trim());
    if (clearImage) formData.append("clearImage", "true");
    if (file) formData.append("file", file);

    setIsSaving(true);
    try {
      if (editingItem) {
        await updateAdminService(editingItem._id, formData);
        setNotice(`Updated "${title.trim()}" and refreshed the public page.`);
      } else {
        await createAdminService(formData);
        setNotice(`Saved "${title.trim()}" (${status === "published" ? "live on website" : "saved as draft"}).`);
      }
      resetForm();
      setShowForm(false);
      await onRefresh();
    } catch (err) {
      handleError(err, "Failed to save service or information entry.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleToggleStatus(item: AdminServiceInfoRecord) {
    setError(null);
    setNotice(null);
    setBusyId(item._id);
    const nextStatus: PublishStatus =
      item.status === "published" ? "draft" : "published";
    try {
      await updateAdminService(item._id, { status: nextStatus });
      setNotice(
        `"${item.title}" is now ${nextStatus === "published" ? "Published (live)" : "Draft (hidden)"}.`
      );
      await onRefresh();
    } catch (err) {
      handleError(err, "Failed to update publish status.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setError(null);
    setNotice(null);
    try {
      await deleteAdminService(deleteTarget._id);
      setNotice(
        `Deleted "${deleteTarget.title}" from the dashboard and public website.`
      );
      setDeleteTarget(null);
      await onRefresh();
    } catch (err) {
      handleError(err, "Failed to delete entry.");
    } finally {
      setIsDeleting(false);
    }
  }

  const selectedDestMeta = destinations.find((d) => d.value === destination);
  const filteredItems = items.filter((item) => {
    if (filterDestination !== "all" && item.destination !== filterDestination) {
      return false;
    }
    if (filterStatus !== "all" && item.status !== filterStatus) {
      return false;
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.destination.toLowerCase().includes(q)
      );
    }
    return true;
  });

  function formatDestLabel(dest: ServiceDestination) {
    return destinations.find((d) => d.value === dest)?.label ?? dest;
  }

  function formatItemPrice(item: AdminServiceInfoRecord) {
    if (item.priceType === "none" || item.priceAmount === null) return "—";
    const formatted = `₹${Math.round(item.priceAmount).toLocaleString("en-IN")}`;
    return item.priceType === "starts_from"
      ? `Starts from ${formatted}`
      : formatted;
  }

  return (
    <div className="space-y-6">
      {/* Header & Add Button */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="font-[family-name:var(--font-playfair)] text-[22px] font-medium text-[var(--color-navy-deep)]">
            Services &amp; Info Manager
          </h2>
          <p className="mt-1 text-[13.5px] text-[var(--color-muted)]">
            Add, edit, publish, or hide clinic services and informational notes
            across treatment pages.
          </p>
        </div>

        <PrimaryButton
          type="button"
          size="md"
          leftIcon={<Plus aria-hidden="true" className="h-4 w-4" />}
          onClick={openNewForm}
          className="w-full justify-center sm:w-auto"
        >
          Add Service or Info
        </PrimaryButton>
      </div>

      {notice && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13.5px] font-medium text-emerald-800"
        >
          <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-red-700"
        >
          {error}
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[var(--color-teal)]/30 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-5 flex items-center justify-between border-b border-[var(--color-border-hairline)] pb-3">
            <h3 className="font-[family-name:var(--font-playfair)] text-[20px] font-medium text-[var(--color-navy-deep)]">
              {editingItem ? `Edit "${editingItem.title}"` : "New Service or Info"}
            </h3>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                resetForm();
              }}
              aria-label="Close form"
              className="rounded-lg p-1.5 text-[var(--color-muted)] hover:bg-[var(--color-surface-low)]"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>Entry Type</label>
              <div className="grid grid-cols-2 gap-2">
                {(["service", "info"] as ServiceEntryType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setEntryType(t)}
                    className={cn(
                      "min-h-[42px] rounded-xl border px-3 py-2 font-[family-name:var(--font-manrope)] text-[13px] font-semibold transition-colors",
                      entryType === t
                        ? "border-[var(--color-teal)] bg-[#DCEFF2]/70 text-[var(--color-teal-dark)]"
                        : "border-[var(--color-border-hairline)] bg-white text-[var(--color-navy)] hover:bg-[var(--color-surface-low)]"
                    )}
                  >
                    {t === "service" ? "Service" : "Information"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="si-destination" className={LABEL_CLASS}>
                Destination Section
              </label>
              <select
                id="si-destination"
                value={destination}
                onChange={(e) =>
                  setDestination(e.target.value as ServiceDestination)
                }
                className={INPUT_CLASS}
              >
                {destinations.map((dest) => (
                  <option key={dest.value} value={dest.value}>
                    {dest.label} ({dest.route})
                  </option>
                ))}
              </select>
              {selectedDestMeta && (
                <p className="mt-1.5 text-[12px] text-[var(--color-teal-dark)]">
                  {selectedDestMeta.sectionDescription}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="si-title" className={LABEL_CLASS}>
                Title *
              </label>
              <input
                id="si-title"
                type="text"
                required
                maxLength={140}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  entryType === "service"
                    ? "e.g. HydraFacial or Laser Toning"
                    : "e.g. Pre-Procedure Skin Preparation"
                }
                className={INPUT_CLASS}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="si-short-desc" className={LABEL_CLASS}>
                {entryType === "info" ? "Body Text *" : "Short Description *"}
              </label>
              <textarea
                id="si-short-desc"
                required
                rows={3}
                maxLength={1200}
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            {entryType === "service" && (
              <>
                <div className="sm:col-span-2">
                  <label htmlFor="si-full-details" className={LABEL_CLASS}>
                    Full Details (Optional)
                  </label>
                  <textarea
                    id="si-full-details"
                    rows={2}
                    maxLength={3000}
                    value={fullDetails}
                    onChange={(e) => setFullDetails(e.target.value)}
                    placeholder="Additional clinical details or protocol notes"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="si-price-type" className={LABEL_CLASS}>
                    Pricing Option
                  </label>
                  <select
                    id="si-price-type"
                    value={priceType}
                    onChange={(e) =>
                      setPriceType(e.target.value as ServicePriceType)
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="none">No price shown</option>
                    <option value="fixed">Fixed price (₹)</option>
                    <option value="starts_from">Starts from (₹)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="si-price-amount" className={LABEL_CLASS}>
                    Price Amount (₹)
                  </label>
                  <input
                    id="si-price-amount"
                    type="number"
                    min={0}
                    max={1000000}
                    disabled={priceType === "none"}
                    value={priceAmount}
                    onChange={(e) => setPriceAmount(e.target.value)}
                    placeholder={priceType === "none" ? "N/A" : "e.g. 999"}
                    className={cn(INPUT_CLASS, priceType === "none" && "opacity-50")}
                  />
                </div>
              </>
            )}

            <div>
              <label htmlFor="si-order" className={LABEL_CLASS}>
                Display Order
              </label>
              <input
                id="si-order"
                type="number"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="si-status" className={LABEL_CLASS}>
                Publish Status
              </label>
              <select
                id="si-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as PublishStatus)}
                className={INPUT_CLASS}
              >
                <option value="published">Published (Live on website)</option>
                <option value="draft">Draft (Hidden from public)</option>
              </select>
            </div>

            <div>
              <label htmlFor="si-image" className={LABEL_CLASS}>
                Optional Image (JPEG, PNG, WebP · max 5 MB)
              </label>
              <label
                htmlFor="si-image"
                className="flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[var(--color-teal)]/45 bg-[var(--color-surface-low)] px-3.5 py-2 text-[13px] font-medium text-[var(--color-navy)] hover:bg-[#DCEFF2]/35"
              >
                <Upload aria-hidden="true" className="h-4 w-4 text-[var(--color-teal)]" />
                <span>{file ? file.name : "Choose image file..."}</span>
              </label>
              <input
                id="si-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
              {previewUrl && !clearImage && (
                <div className="mt-2 flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="h-14 w-14 rounded-lg border border-[var(--color-border-hairline)] object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setFile(null);
                      setPreviewUrl(null);
                      setClearImage(true);
                    }}
                    className="text-[12px] font-semibold text-red-600 hover:underline"
                  >
                    Remove image
                  </button>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="si-image-alt" className={LABEL_CLASS}>
                Image Alt Text
              </label>
              <input
                id="si-image-alt"
                type="text"
                maxLength={200}
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="Describe the image for accessibility"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[var(--color-border-hairline)] pt-4 sm:flex-row sm:justify-end">
            <SecondaryButton
              type="button"
              size="md"
              onClick={() => {
                setShowForm(false);
                resetForm();
              }}
            >
              Cancel
            </SecondaryButton>
            <PrimaryButton type="submit" size="md" disabled={isSaving}>
              {isSaving
                ? "Saving..."
                : editingItem
                ? "Save Changes"
                : "Create Entry"}
            </PrimaryButton>
          </div>
        </form>
      )}

      {/* Search & Filters */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-4 shadow-xs sm:grid-cols-3">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title or description..."
            aria-label="Search services and info"
            className="w-full rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] py-2 pl-9 pr-3 text-[13.5px] text-[var(--color-navy-deep)] focus:border-[var(--color-teal)] focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={filterDestination}
          onChange={(e) => setFilterDestination(e.target.value)}
          aria-label="Filter by destination page"
          className={INPUT_CLASS}
        >
          <option value="all">All Destination Pages</option>
          {destinations.map((d) => (
            <option key={d.value} value={d.value}>
              {d.label}
            </option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          aria-label="Filter by publish status"
          className={INPUT_CLASS}
        >
          <option value="all">All Statuses</option>
          <option value="published">Published (Live)</option>
          <option value="draft">Draft (Hidden)</option>
        </select>
      </div>

      {/* Responsive List */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-8 text-center text-[14px] text-[var(--color-muted)]">
            No matching services or information entries found.
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item._id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-5"
            >
              <div className="flex min-w-0 items-start gap-3.5">
                {item.imageUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt || item.title}
                    className="h-14 w-14 shrink-0 rounded-xl border border-[var(--color-border-hairline)] object-cover"
                  />
                ) : null}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--color-surface-low)] px-2.5 py-0.5 font-[family-name:var(--font-manrope)] text-[10.5px] font-bold uppercase tracking-wider text-[var(--color-navy)]">
                      {item.entryType === "info" ? "Info" : "Service"}
                    </span>
                    <span className="rounded-full bg-[#DCEFF2]/70 px-2.5 py-0.5 font-[family-name:var(--font-manrope)] text-[10.5px] font-bold uppercase tracking-wider text-[var(--color-teal-dark)]">
                      {formatDestLabel(item.destination)}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 font-[family-name:var(--font-manrope)] text-[10.5px] font-bold uppercase tracking-wider",
                        item.status === "published"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      )}
                    >
                      {item.status === "published" ? "Live" : "Draft"}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-[family-name:var(--font-playfair)] text-[18px] font-medium text-[var(--color-navy-deep)]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[13px] text-[var(--color-muted)]">
                    {item.shortDescription}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-[family-name:var(--font-manrope)] text-[12px] text-[var(--color-charcoal)]">
                    <span>Order: {item.order}</span>
                    <span>Price: {formatItemPrice(item)}</span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={busyId === item._id}
                  onClick={() => handleToggleStatus(item)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--color-border-hairline)] bg-white px-3 py-1.5 font-[family-name:var(--font-manrope)] text-[12.5px] font-semibold text-[var(--color-navy)] hover:bg-[var(--color-surface-low)] disabled:opacity-50"
                >
                  {item.status === "published" ? (
                    <>
                      <EyeOff aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Hide</span>
                    </>
                  ) : (
                    <>
                      <Eye aria-hidden="true" className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Publish</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openEditForm(item)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--color-border-hairline)] bg-white px-3 py-1.5 font-[family-name:var(--font-manrope)] text-[12.5px] font-semibold text-[var(--color-navy)] hover:bg-[var(--color-surface-low)]"
                >
                  <Pencil aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-red-200 bg-white px-3 py-1.5 font-[family-name:var(--font-manrope)] text-[12.5px] font-semibold text-red-600 hover:bg-red-50"
                >
                  <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <DeleteConfirmModal
        isOpen={Boolean(deleteTarget)}
        itemName={deleteTarget?.title ?? ""}
        itemTypeLabel={deleteTarget?.entryType === "info" ? "Information" : "Service"}
        isDeleting={isDeleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
