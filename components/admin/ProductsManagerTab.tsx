"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { DeleteConfirmModal } from "@/components/admin/DeleteConfirmModal";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import {
  ApiError,
  createAdminProduct,
  deleteAdminProduct,
  updateAdminProduct,
  type AdminProductRecord,
  type PublishStatus,
} from "@/services";

interface ProductsManagerTabProps {
  items: AdminProductRecord[];
  categories: string[];
  onRefresh: () => Promise<void>;
  onUnauthorized: () => void;
}

const INPUT_CLASS =
  "w-full rounded-xl border border-[var(--color-border-hairline)] bg-white px-3.5 py-2.5 text-[14px] text-[var(--color-navy-deep)] focus:border-[var(--color-teal)] focus:outline-none";
const LABEL_CLASS =
  "mb-1.5 block font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--color-navy)]";

export function ProductsManagerTab({
  items,
  categories,
  onRefresh,
  onUnauthorized,
}: ProductsManagerTabProps) {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<AdminProductRecord | null>(
    null
  );

  const [name, setName] = useState("");
  const [category, setCategory] = useState(categories[0] || "Lip Care");
  const [badge, setBadge] = useState("");
  const [sizeLabel, setSizeLabel] = useState("");
  const [description, setDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");
  const [usage, setUsage] = useState("");
  const [keyFocusText, setKeyFocusText] = useState("");
  const [priceAmount, setPriceAmount] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [featuredOnHome, setFeaturedOnHome] = useState(false);
  const [status, setStatus] = useState<PublishStatus>("published");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [clearImage, setClearImage] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminProductRecord | null>(
    null
  );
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
    setName("");
    setCategory(categories[0] || "Lip Care");
    setBadge("");
    setSizeLabel("");
    setDescription("");
    setFullDescription("");
    setUsage("");
    setKeyFocusText("");
    setPriceAmount("");
    setImageAlt("");
    setFeaturedOnHome(false);
    setStatus("published");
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

  function openEditForm(item: AdminProductRecord) {
    resetForm();
    setEditingItem(item);
    setName(item.name);
    setCategory(item.category);
    setBadge(item.badge);
    setSizeLabel(item.sizeLabel);
    setDescription(item.description);
    setFullDescription(item.fullDescription);
    setUsage(item.usage);
    setKeyFocusText(item.keyFocus.join("\n"));
    setPriceAmount(item.priceAmount !== null ? String(item.priceAmount) : "");
    setImageAlt(item.imageAlt);
    setFeaturedOnHome(item.featuredOnHome);
    setStatus(item.status);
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
    formData.append("name", name.trim());
    formData.append("category", category);
    formData.append("badge", badge.trim() || category);
    formData.append("sizeLabel", sizeLabel.trim());
    formData.append("description", description.trim());
    formData.append("fullDescription", fullDescription.trim());
    formData.append("usage", usage.trim());
    formData.append("keyFocus", keyFocusText.trim());
    formData.append("priceAmount", priceAmount.trim());
    formData.append("imageAlt", imageAlt.trim());
    formData.append("featuredOnHome", String(featuredOnHome));
    formData.append("status", status);
    if (clearImage) formData.append("clearImage", "true");
    if (file) formData.append("file", file);

    setIsSaving(true);
    try {
      if (editingItem) {
        await updateAdminProduct(editingItem._id, formData);
        setNotice(`Updated "${name.trim()}" and refreshed AL Beauty.`);
      } else {
        await createAdminProduct(formData);
        setNotice(
          `Added "${name.trim()}" (${status === "published" ? "live in AL Beauty" : "saved as draft"}).`
        );
      }
      resetForm();
      setShowForm(false);
      await onRefresh();
    } catch (err) {
      handleError(err, "Failed to save product.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleToggleStatus(item: AdminProductRecord) {
    setError(null);
    setNotice(null);
    setBusyId(item._id);
    const nextStatus: PublishStatus =
      item.status === "published" ? "draft" : "published";
    try {
      await updateAdminProduct(item._id, { status: nextStatus });
      setNotice(
        `"${item.name}" is now ${nextStatus === "published" ? "Published (live)" : "Draft (hidden)"}.`
      );
      await onRefresh();
    } catch (err) {
      handleError(err, "Failed to update product visibility.");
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
      await deleteAdminProduct(deleteTarget._id);
      setNotice(
        `Deleted "${deleteTarget.name}" from AL Beauty and the product catalogue.`
      );
      setDeleteTarget(null);
      await onRefresh();
    } catch (err) {
      handleError(err, "Failed to delete product.");
    } finally {
      setIsDeleting(false);
    }
  }

  const allCategories = Array.from(
    new Set([...categories, ...items.map((i) => i.category)])
  );

  const filteredItems = items.filter((item) => {
    if (filterCategory !== "all" && item.category !== filterCategory) {
      return false;
    }
    if (filterStatus !== "all" && item.status !== filterStatus) {
      return false;
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header & Add Button */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--color-border-hairline)] bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2 className="font-[family-name:var(--font-playfair)] text-[22px] font-medium text-[var(--color-navy-deep)]">
            AL Beauty Products Manager
          </h2>
          <p className="mt-1 text-[13.5px] text-[var(--color-muted)]">
            Manage AL Beauty listings, prices, images, homepage features, and
            product visibility.
          </p>
        </div>

        <PrimaryButton
          type="button"
          size="md"
          leftIcon={<Plus aria-hidden="true" className="h-4 w-4" />}
          onClick={openNewForm}
          className="w-full justify-center sm:w-auto"
        >
          Add Product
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
              {editingItem ? `Edit "${editingItem.name}"` : "Add New Product"}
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
              <label htmlFor="prod-name" className={LABEL_CLASS}>
                Product Name *
              </label>
              <input
                id="prod-name"
                type="text"
                required
                maxLength={140}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rose Lip Balm"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="prod-category" className={LABEL_CLASS}>
                AL Beauty Category *
              </label>
              <select
                id="prod-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={INPUT_CLASS}
              >
                {allCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="prod-price" className={LABEL_CLASS}>
                Optional Price (₹ — leave blank for Enquiry only)
              </label>
              <input
                id="prod-price"
                type="number"
                min={0}
                max={1000000}
                value={priceAmount}
                onChange={(e) => setPriceAmount(e.target.value)}
                placeholder="e.g. 450"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="prod-size" className={LABEL_CLASS}>
                Size / Volume Label (Optional)
              </label>
              <input
                id="prod-size"
                type="text"
                maxLength={80}
                value={sizeLabel}
                onChange={(e) => setSizeLabel(e.target.value)}
                placeholder="e.g. Net Vol. 200 ml"
                className={INPUT_CLASS}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="prod-short-desc" className={LABEL_CLASS}>
                Short Description *
              </label>
              <textarea
                id="prod-short-desc"
                required
                rows={2}
                maxLength={1000}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="prod-full-desc" className={LABEL_CLASS}>
                Full Description (Shown on product detail page)
              </label>
              <textarea
                id="prod-full-desc"
                rows={3}
                maxLength={3000}
                value={fullDescription}
                onChange={(e) => setFullDescription(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="prod-usage" className={LABEL_CLASS}>
                How to Use (Optional)
              </label>
              <textarea
                id="prod-usage"
                rows={2}
                maxLength={600}
                value={usage}
                onChange={(e) => setUsage(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="prod-key-focus" className={LABEL_CLASS}>
                Key Focus Points (One per line)
              </label>
              <textarea
                id="prod-key-focus"
                rows={2}
                value={keyFocusText}
                onChange={(e) => setKeyFocusText(e.target.value)}
                placeholder="Deep hydration&#10;Suitable for daily wear"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="prod-image" className={LABEL_CLASS}>
                Main Product Image (JPEG, PNG, WebP · max 5 MB)
              </label>
              <label
                htmlFor="prod-image"
                className="flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[var(--color-teal)]/45 bg-[var(--color-surface-low)] px-3.5 py-2 text-[13px] font-medium text-[var(--color-navy)] hover:bg-[#DCEFF2]/35"
              >
                <Upload aria-hidden="true" className="h-4 w-4 text-[var(--color-teal)]" />
                <span>{file ? file.name : "Choose product image..."}</span>
              </label>
              <input
                id="prod-image"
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
                    alt="Product preview"
                    className="h-14 w-14 rounded-lg border border-[var(--color-border-hairline)] object-contain p-1"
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
              <label htmlFor="prod-image-alt" className={LABEL_CLASS}>
                Image Alt Text
              </label>
              <input
                id="prod-image-alt"
                type="text"
                maxLength={200}
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                placeholder="Describe packaging and product"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="prod-status" className={LABEL_CLASS}>
                Publish Status
              </label>
              <select
                id="prod-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as PublishStatus)}
                className={INPUT_CLASS}
              >
                <option value="published">Published (Live in AL Beauty)</option>
                <option value="draft">Draft (Hidden from public)</option>
              </select>
            </div>

            <div className="flex items-end pb-1">
              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] px-4 py-2.5 text-[13.5px] font-medium text-[var(--color-navy-deep)]">
                <input
                  type="checkbox"
                  checked={featuredOnHome}
                  onChange={(e) => setFeaturedOnHome(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-teal)]"
                />
                <span>Featured in Homepage AL Beauty Preview</span>
              </label>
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
                : "Create Product"}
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
            placeholder="Search product name or category..."
            aria-label="Search products"
            className="w-full rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-low)] py-2 pl-9 pr-3 text-[13.5px] text-[var(--color-navy-deep)] focus:border-[var(--color-teal)] focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          aria-label="Filter by product category"
          className={INPUT_CLASS}
        >
          <option value="all">All Categories</option>
          {allCategories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          aria-label="Filter by product visibility"
          className={INPUT_CLASS}
        >
          <option value="all">All Visibility</option>
          <option value="published">Published (Live)</option>
          <option value="draft">Draft (Hidden)</option>
        </select>
      </div>

      {/* Product List */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-[var(--color-border-hairline)] bg-white p-8 text-center text-[14px] text-[var(--color-muted)]">
            No matching products found.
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
                    alt={item.imageAlt || item.name}
                    className="h-16 w-16 shrink-0 rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-ivory)] object-contain p-1"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border-hairline)] bg-[var(--color-surface-ivory)] text-[10px] font-semibold uppercase text-[var(--color-outline)]">
                    No photo
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#DCEFF2]/70 px-2.5 py-0.5 font-[family-name:var(--font-manrope)] text-[10.5px] font-bold uppercase tracking-wider text-[var(--color-teal-dark)]">
                      {item.category}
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
                    {item.featuredOnHome && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-[family-name:var(--font-manrope)] text-[10.5px] font-bold uppercase tracking-wider text-amber-700">
                        <Star aria-hidden="true" className="h-3 w-3" />
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1.5 font-[family-name:var(--font-playfair)] text-[18px] font-medium text-[var(--color-navy-deep)]">
                    {item.name}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-[family-name:var(--font-manrope)] text-[12.5px] text-[var(--color-charcoal)]">
                    <span className="font-semibold text-[var(--color-teal-dark)]">
                      {item.priceAmount !== null
                        ? `₹${Math.round(item.priceAmount).toLocaleString("en-IN")}`
                        : "Enquiry only (no price)"}
                    </span>
                    <span className="text-[var(--color-muted)]">
                      /products/{item.slug}
                    </span>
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
        itemName={deleteTarget?.name ?? ""}
        itemTypeLabel="Product"
        isDeleting={isDeleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
