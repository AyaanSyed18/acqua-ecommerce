"use client";

import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface IngredientInput {
  name: string;
  origin: string;
  layer: "top" | "heart" | "base";
  extraction: string;
  role: string;
  description: string;
}

export default function AdminPage() {
  // Products list state
  const [productsList, setProductsList] = useState<any[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  // Form edit states
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Product field states
  const [name, setName] = useState("");
  const [subName, setSubName] = useState("");
  const [price, setPrice] = useState("");
  const [priceNum, setPriceNum] = useState<number>(0);
  const [description, setDescription] = useState("");
  const [themeColor, setThemeColor] = useState("#8B5CF6");
  const [gradient, setGradient] = useState("linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)");
  const [family, setFamily] = useState("Floral Woody");
  const [concentration, setConcentration] = useState("Eau de Parfum — 20% compounds");
  const [sillage, setSillage] = useState("Enveloping, intimate trail");
  const [longevity, setLongevity] = useState("8–10 hours on skin");

  const [features, setFeatures] = useState<string[]>(["Turkish Rose", "Saffron", "Cashmere Wood"]);
  const [newFeature, setNewFeature] = useState("");

  const [stats, setStats] = useState<{ label: string; val: string }[]>([
    { label: "Longevity", val: "8h+" },
    { label: "Sillage", val: "Moderate" },
    { label: "Type", val: "Eau de Parfum" },
  ]);

  // Sections
  const [section1, setSection1] = useState({ title: "ROSE.", subtitle: "The velvet petal." });
  const [section2, setSection2] = useState({
    title: "A crimson horizon.",
    subtitle: "Fresh Turkish roses kissed by warm morning sun.",
  });
  const [section3, setSection3] = useState({
    title: "Earthy sophistication.",
    subtitle: "A grounding base of rich saffron and dry cedarwood.",
  });
  const [section4, setSection4] = useState({ title: "Whispering petals.", subtitle: "" });

  const [detailsSection, setDetailsSection] = useState({
    title: "Crimson Altar",
    description: "Deep, velvety damask rose absolute blended with warm spices.",
    imageAlt: "ROSE Perfume Details",
  });

  const [craftsmanshipSection, setCraftsmanshipSection] = useState({
    title: "Petal Distillation",
    description: "Steam-distilled over clay pots to capture the volatile essence.",
  });

  const [buyNowSection, setBuyNowSection] = useState({
    price: "$130",
    unit: "per 100ml bottle",
    fragranceNotes: ["Top: Damask Rose, Saffron", "Heart: Turkish Rose, Peony", "Base: Cashmere Wood, Musk"],
    deliveryPromise: "Complimentary express delivery in signature velvet wrap.",
    returnPolicy: "Try the included 2ml sample. Unopened full bottles returnable in 14 days.",
  });

  // Ingredients
  const [ingredients, setIngredients] = useState<IngredientInput[]>([
    {
      name: "Damask Rose Absolute",
      origin: "Isparta, Turkey",
      layer: "top",
      extraction: "Solvent extraction",
      role: "Crimson depth",
      description: "Harvested at sunrise, this absolute delivers a deep, velvet texture.",
    },
    {
      name: "Cashmeran®",
      origin: "Synthetic",
      layer: "base",
      extraction: "Synthetic musk",
      role: "Warm skin wrap",
      description: "Provides a cashmere-like warmth that grounds the rose petals.",
    },
  ]);

  const [newIngredient, setNewIngredient] = useState<IngredientInput>({
    name: "",
    origin: "",
    layer: "top",
    extraction: "",
    role: "",
    description: "",
  });

  // ZIP file and Product Shot states
  const [zipFile, setZipFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [productShot, setProductShot] = useState<File | null>(null);
  const [productShotPreview, setProductShotPreview] = useState<string | null>(null);
  const shotInputRef = useRef<HTMLInputElement>(null);
  
  const formRef = useRef<HTMLDivElement>(null);

  // Upload/Progress States
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  // Fetch product list
  const fetchProducts = async () => {
    try {
      setLoadingProducts(true);
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        setProductsList(data);
      }
    } catch (e) {
      console.error("Failed to load products", e);
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature("");
    }
  };

  const handleRemoveFeature = (idx: number) => {
    setFeatures(features.filter((_, i) => i !== idx));
  };

  const handleAddIngredient = () => {
    if (newIngredient.name.trim()) {
      setIngredients([...ingredients, { ...newIngredient }]);
      setNewIngredient({
        name: "",
        origin: "",
        layer: "top",
        extraction: "",
        role: "",
        description: "",
      });
    }
  };

  const handleRemoveIngredient = (idx: number) => {
    setIngredients(ingredients.filter((_, i) => i !== idx));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.type === "application/zip" || file.name.endsWith(".zip")) {
        setZipFile(file);
        setError(null);
      } else {
        setError("Only ZIP files are supported");
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setZipFile(files[0]);
      setError(null);
    }
  };

  // Click on pre-existing fragrance to edit
  const handleEditClick = (p: any) => {
    setIsEditing(true);
    setEditingId(p.id);
    setName(p.name);
    setSubName(p.subName || "");
    setPrice(p.price);
    setPriceNum(p.priceNum || 0);
    setDescription(p.description || "");
    setThemeColor(p.themeColor || "#8B5CF6");
    setGradient(p.gradient || "");
    setFamily(p.family || "");
    setConcentration(p.concentration || "");
    setSillage(p.sillage || "");
    setLongevity(p.longevity || "");
    setFeatures(p.features || []);
    setStats(p.stats || []);
    setIngredients(p.ingredients || []);
    
    setSection1(p.section1 || { title: "", subtitle: "" });
    setSection2(p.section2 || { title: "", subtitle: "" });
    setSection3(p.section3 || { title: "", subtitle: "" });
    setSection4(p.section4 || { title: "", subtitle: "" });

    setDetailsSection(p.detailsSection || { title: "", description: "", imageAlt: "" });
    setCraftsmanshipSection(p.craftsmanshipSection || { title: "", description: "" });
    
    // Fallback if buyNowSection.price is empty, default to product price
    const buyPrice = p.buyNowSection?.price || p.price;
    setBuyNowSection(p.buyNowSection ? { ...p.buyNowSection, price: buyPrice } : {
      price: buyPrice,
      unit: "per 100ml bottle",
      fragranceNotes: [],
      deliveryPromise: "",
      returnPolicy: "",
    });

    setZipFile(null); // Keep existing frames unless ZIP is specifically selected
    
    // Set current product shot preview
    setProductShotPreview(p.productShotUrl || null);
    setProductShot(null);

    setError(null);
    setSuccess(false);

    // Scroll form into view
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Reset form / Cancel editing
  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingId(null);
    setName("");
    setSubName("");
    setPrice("");
    setPriceNum(0);
    setDescription("");
    setThemeColor("#8B5CF6");
    setGradient("linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)");
    setFamily("Floral Woody");
    setConcentration("Eau de Parfum — 20% compounds");
    setSillage("Enveloping, intimate trail");
    setLongevity("8–10 hours on skin");
    setFeatures(["Turkish Rose", "Saffron", "Cashmere Wood"]);
    setIngredients([
      {
        name: "Damask Rose Absolute",
        origin: "Isparta, Turkey",
        layer: "top",
        extraction: "Solvent extraction",
        role: "Crimson depth",
        description: "Harvested at sunrise, this absolute delivers a deep, velvet texture.",
      },
      {
        name: "Cashmeran®",
        origin: "Synthetic",
        layer: "base",
        extraction: "Synthetic musk",
        role: "Warm skin wrap",
        description: "Provides a cashmere-like warmth that grounds the rose petals.",
      },
    ]);
    setStats([
      { label: "Longevity", val: "8h+" },
      { label: "Sillage", val: "Moderate" },
      { label: "Type", val: "Eau de Parfum" },
    ]);
    setSection1({ title: "ROSE.", subtitle: "The velvet petal." });
    setSection2({
      title: "A crimson horizon.",
      subtitle: "Fresh Turkish roses kissed by warm morning sun.",
    });
    setSection3({
      title: "Earthy sophistication.",
      subtitle: "A grounding base of rich saffron and dry cedarwood.",
    });
    setSection4({ title: "Whispering petals.", subtitle: "" });
    setDetailsSection({
      title: "Crimson Altar",
      description: "Deep, velvety damask rose absolute blended with warm spices.",
      imageAlt: "ROSE Perfume Details",
    });
    setCraftsmanshipSection({
      title: "Petal Distillation",
      description: "Steam-distilled over clay pots to capture the volatile essence.",
    });
    setBuyNowSection({
      price: "$130",
      unit: "per 100ml bottle",
      fragranceNotes: ["Top: Damask Rose, Saffron", "Heart: Turkish Rose, Peony", "Base: Cashmere Wood, Musk"],
      deliveryPromise: "Complimentary express delivery in signature velvet wrap.",
      returnPolicy: "Try the included 2ml sample. Unopened full bottles returnable in 14 days.",
    });
    setZipFile(null);
    setProductShot(null);
    setProductShotPreview(null);
    setError(null);
  };

  // Autofill test data
  const handleAutofill = () => {
    setName("ROSA");
    setSubName("Velvet Crimson Horizon.");
    setPrice("$130");
    setPriceNum(130);
    setDescription("Damask Rose - Warm Saffron - Cashmere Wood");
    setThemeColor("#7C3AED");
    setGradient("linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)");
    setFamily("Floriental / Spicy Rose");
    setConcentration("Eau de Parfum — 20% compounds");
    setSillage("Moderate projection for 3h, settling to a close velvet trail");
    setLongevity("8–10 hours on skin, 20h on fabric");
    
    setSection1({ title: "ROSA.", subtitle: "Velvet crimson horizon." });
    setSection2({ title: "A dawn harvest.", subtitle: "Velvety Turkish roses picked at sunrise, sparkling with early dew." });
    setSection3({ title: "A dry spice touch.", subtitle: "Warm saffron and golden resins weaving a luxurious mystery." });
    setSection4({ title: "Seductive skin trace.", subtitle: "" });
    
    setDetailsSection({
      title: "Crimson Harvest",
      description: "ROSA captures the voluptuous sweetness of Turkish Damask rose. Tempered by golden spices and anchored by rich cashmeran, it represents pure romance.",
      imageAlt: "ROSA Perfume details",
    });

    setCraftsmanshipSection({
      title: "Hand-Crafted Extraction",
      description: "Our rose absolute is extracted via traditional methods, ensuring the full complexity of the petals is preserved without any alteration.",
    });

    setBuyNowSection({
      price: "$130",
      unit: "per 100ml bottle",
      fragranceNotes: ["Top: Damask Rose, Saffron", "Heart: Warm Cinnamon, Red Fruits", "Base: Cashmeran, White Musk"],
      deliveryPromise: "Complimentary premium shipping. Delivered in our custom violet-lined packaging.",
      returnPolicy: "Includes a 2ml trial vial. Try before opening the sealed full size.",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) {
      setError("Please fill in Name and Price fields.");
      return;
    }
    
    if (!isEditing && !zipFile) {
      setError("Please upload an animation frame sequence ZIP file for new product creation.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);
    setStatusMessage(isEditing ? "Connecting to update server..." : "Establishing connection to registration server...");

    try {
      const data = new FormData();
      if (isEditing && editingId) {
        data.append("id", editingId);
      }
      data.append("name", name);
      data.append("subName", subName);
      data.append("price", price);
      data.append("priceNum", String(priceNum));
      data.append("description", description);
      data.append("themeColor", themeColor);
      data.append("gradient", gradient);
      data.append("family", family);
      data.append("concentration", concentration);
      data.append("sillage", sillage);
      data.append("longevity", longevity);
      
      if (zipFile) {
        data.append("zipFile", zipFile);
      }

      if (productShot) {
        data.append("productShot", productShot);
      }

      data.append("features", JSON.stringify(features));
      data.append("stats", JSON.stringify(stats));
      data.append("ingredients", JSON.stringify(ingredients));

      data.append("section1", JSON.stringify(section1));
      data.append("section2", JSON.stringify(section2));
      data.append("section3", JSON.stringify(section3));
      data.append("section4", JSON.stringify(section4));

      const updatedBuyNow = {
        ...buyNowSection,
        price: price,
      };

      data.append("detailsSection", JSON.stringify(detailsSection));
      data.append("craftsmanshipSection", JSON.stringify(craftsmanshipSection));
      data.append("buyNowSection", JSON.stringify(updatedBuyNow));

      setStatusMessage(isEditing ? "Sending product updates to server..." : "Uploading package to server...");
      
      const endpoint = "/api/products";
      const method = isEditing ? "PUT" : "POST";
      
      const response = await fetch(endpoint, {
        method: method,
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit product changes");
      }

      setStatusMessage(isEditing ? "Applying changes..." : "Extracting and registering files in GridFS...");
      setSuccess(true);
      setStatusMessage(isEditing ? "Product successfully updated!" : "Product successfully published!");
      
      // Reset form and re-fetch listing
      handleCancelEdit();
      await fetchProducts();
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main
        className="min-h-screen bg-[#070712] px-6 py-24 text-white"
        style={{
          background: "radial-gradient(circle at 50% 10%, #151030 0%, #070712 60%)",
        }}
      >
        <div className="mx-auto max-w-4xl pt-12">
          {/* Header */}
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">
                Workspace / Admin Panel
              </p>
              <h1 className="mt-1 text-3xl font-black tracking-wider uppercase md:text-4xl">
                Fragrance Management
              </h1>
            </div>
            {!isEditing && (
              <button
                type="button"
                onClick={handleAutofill}
                className="rounded-full border border-violet-500/30 bg-violet-500/10 px-6 py-2.5 text-xs font-semibold tracking-wider text-violet-300 uppercase backdrop-blur-sm transition-all hover:bg-violet-500/20 active:scale-95 animate-pulse"
              >
                🪄 Autofill Demo Data
              </button>
            )}
          </div>

          {/* ── Section: Listed/Registered Perfumes ────────────────────── */}
          <div className="mb-12 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <h2 className="mb-4 text-lg font-bold tracking-widest text-violet-300 uppercase">
              Registered Fragrances
            </h2>
            
            {loadingProducts ? (
              <div className="flex items-center justify-center py-10">
                <div className="relative flex h-10 w-10 items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-white/5" />
                  <div className="absolute inset-0 rounded-full border-4 border-t-violet-400 animate-spin" />
                </div>
              </div>
            ) : productsList.length === 0 ? (
              <p className="py-6 text-center text-sm text-white/40">No fragrances loaded in the database.</p>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-white/5 bg-black/20">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5 text-xs font-semibold uppercase tracking-wider text-white/50">
                      <th className="px-6 py-4">Perfume</th>
                      <th className="px-6 py-4">Description</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {productsList.map((product) => (
                      <tr key={product.id} className="transition-all hover:bg-white/5">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            {product.productShotUrl ? (
                              <img
                                src={product.productShotUrl}
                                alt={product.name}
                                className="h-8 w-8 rounded-md object-contain border border-white/10 bg-black/20"
                              />
                            ) : (
                              <span
                                className="h-4 w-4 rounded-full border border-white/20 shadow-md"
                                style={{ background: product.themeColor }}
                              />
                            )}
                            <div>
                              <span className="font-bold text-white uppercase">{product.name}</span>
                              <span className="block text-xs text-white/40">{product.family}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-white/60 line-clamp-1 max-w-[200px] mt-2">
                          {product.description}
                        </td>
                        <td className="px-6 py-4 font-semibold text-white">{product.price}</td>
                        <td className="px-6 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleEditClick(product)}
                            className="rounded-full bg-violet-600/25 border border-violet-500/35 px-4.5 py-1.5 text-xs font-semibold text-violet-300 transition-all hover:bg-violet-600 hover:text-white"
                          >
                            Edit Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* ── Section: Form Container ───────────────────────────────── */}
          <div ref={formRef} className="space-y-8">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <h2 className="text-xl font-black tracking-widest text-violet-300 uppercase">
                {isEditing ? `Edit Fragrance: ${name}` : "Create New Fragrance"}
              </h2>
              {isEditing && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="text-xs font-semibold tracking-wider text-white/50 hover:text-white uppercase"
                >
                  Cancel Edit ×
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {error && (
                <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
                  ⚠️ {error}
                </div>
              )}

              {success && (
                <div className="rounded-2xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-300">
                  ✓ Operation completed successfully!
                </div>
              )}

              {/* Product Shot & ZIP Upload Grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Product Shot Input */}
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <div className="mb-2 flex items-baseline justify-between">
                    <h2 className="text-lg font-bold tracking-widest text-violet-300 uppercase">
                      Product Shot Image
                    </h2>
                    {isEditing && (
                      <span className="text-xs text-white/40 font-medium">
                        Optional
                      </span>
                    )}
                  </div>
                  <div
                    onClick={() => shotInputRef.current?.click()}
                    className={`flex h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed transition-all duration-300 ${
                      productShot || productShotPreview
                        ? "border-green-500/30 bg-green-500/5"
                        : "border-white/20 bg-black/20 hover:border-white/40 hover:bg-black/40"
                    }`}
                  >
                    <input
                      type="file"
                      ref={shotInputRef}
                      onChange={(e) => {
                        const files = e.target.files;
                        if (files && files.length > 0) {
                          const file = files[0];
                          setProductShot(file);
                          setProductShotPreview(URL.createObjectURL(file));
                        }
                      }}
                      accept="image/*"
                      className="hidden"
                    />
                    {productShotPreview ? (
                      <div className="relative h-32 w-32 overflow-hidden rounded-xl">
                        <img
                          src={productShotPreview}
                          alt="Product shot preview"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="text-center px-4">
                        <svg
                          width="36"
                          height="36"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#8b5cf6"
                          strokeWidth="1.5"
                          className="mx-auto mb-3"
                        >
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                          <circle cx="8.5" cy="8.5" r="1.5" />
                          <polyline points="21 15 16 10 5 21" />
                        </svg>
                        <p className="font-medium text-white/80">Select Showcase Image</p>
                        <p className="mt-1 text-xs text-white/40">
                          Upload still shot of the bottle (PNG/JPG)
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* ZIP Upload Input */}
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <div className="mb-2 flex items-baseline justify-between">
                    <h2 className="text-lg font-bold tracking-widest text-violet-300 uppercase">
                      Animation Frames (.ZIP)
                    </h2>
                    {isEditing && (
                      <span className="text-xs text-white/40 font-medium">
                        Optional
                      </span>
                    )}
                  </div>
                  
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed transition-all duration-300 ${
                      isDragOver
                        ? "border-violet-400 bg-violet-500/10"
                        : zipFile
                        ? "border-green-500/30 bg-green-500/5"
                        : "border-white/20 bg-black/20 hover:border-white/40 hover:bg-black/40"
                    }`}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileSelect}
                      accept=".zip"
                      className="hidden"
                    />
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={zipFile ? "#22c55e" : "#8b5cf6"}
                      strokeWidth="1.5"
                      className="mx-auto mb-3"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    {zipFile ? (
                      <div className="text-center">
                        <p className="font-semibold text-green-400">{zipFile.name}</p>
                        <p className="mt-1 text-xs text-white/40">
                          {(zipFile.size / 1024 / 1024).toFixed(2)} MB — Ready
                        </p>
                      </div>
                    ) : (
                      <div className="text-center px-4">
                        <p className="font-medium text-white/80">
                          {isEditing ? "ZIP only to replace frames" : "Drag and drop frames.zip here"}
                        </p>
                        <p className="mt-1 text-xs text-white/40">
                          ZIP file containing exactly 192 JPEGs (`frame_001.jpg` to `frame_192.jpg`)
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Basic Details */}
              <div className="grid grid-cols-1 gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:grid-cols-2">
                <h2 className="col-span-full text-lg font-bold tracking-widest text-violet-300 uppercase">
                  Basic Details
                </h2>
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ROSA"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                    disabled={isEditing}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Subname
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Velvet crimson horizon."
                    value={subName}
                    onChange={(e) => setSubName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Price (Display) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. $130"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Price (Numeric) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 130"
                    value={priceNum || ""}
                    onChange={(e) => setPriceNum(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div className="col-span-full">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Short Description (Note tags)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Damask Rose - Warm Saffron - Cashmere Wood"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Theme Color (Hex)
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="color"
                      value={themeColor}
                      onChange={(e) => setThemeColor(e.target.value)}
                      className="h-11 w-14 cursor-pointer rounded-xl border border-white/10 bg-black/30 p-1"
                    />
                    <input
                      type="text"
                      value={themeColor}
                      onChange={(e) => setThemeColor(e.target.value)}
                      className="flex-1 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Background CSS Gradient
                  </label>
                  <input
                    type="text"
                    placeholder="linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)"
                    value={gradient}
                    onChange={(e) => setGradient(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Specifications */}
              <div className="grid grid-cols-1 gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:grid-cols-2">
                <h2 className="col-span-full text-lg font-bold tracking-widest text-violet-300 uppercase">
                  Specifications
                </h2>
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Fragrance Family
                  </label>
                  <input
                    type="text"
                    value={family}
                    onChange={(e) => setFamily(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Concentration
                  </label>
                  <input
                    type="text"
                    value={concentration}
                    onChange={(e) => setConcentration(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Sillage
                  </label>
                  <input
                    type="text"
                    value={sillage}
                    onChange={(e) => setSillage(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Longevity Description
                  </label>
                  <input
                    type="text"
                    value={longevity}
                    onChange={(e) => setLongevity(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>

                {/* Feature highlights */}
                <div className="col-span-full">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Feature Highlights
                  </label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {features.map((f, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/20 border border-violet-500/30 px-3 py-1.5 text-xs text-violet-300"
                      >
                        {f}
                        <button
                          type="button"
                          onClick={() => handleRemoveFeature(i)}
                          className="text-white/40 hover:text-white"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Saffron accord"
                      value={newFeature}
                      onChange={(e) => setNewFeature(e.target.value)}
                      className="flex-1 rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddFeature}
                      className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold transition-all hover:bg-white/20"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Ingredients & Layer Profile */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl space-y-6">
                <h2 className="text-lg font-bold tracking-widest text-violet-300 uppercase">
                  Ingredients & Layer Profile
                </h2>

                <div className="space-y-3">
                  {ingredients.map((ing, i) => (
                    <div
                      key={i}
                      className="flex items-start justify-between rounded-2xl border border-white/5 bg-black/20 p-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white">{ing.name}</span>
                          <span className="rounded-full bg-white/15 px-2 py-0.5 text-[9px] uppercase tracking-widest text-white/70">
                            {ing.layer} Layer
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-white/55">
                          Origin: {ing.origin} | Extraction: {ing.extraction} | Role: {ing.role}
                        </p>
                        <p className="mt-2 text-sm text-white/70">{ing.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveIngredient(i)}
                        className="text-white/30 hover:text-white"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add ingredient sub-form */}
                <div className="border-t border-white/5 pt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <h3 className="col-span-full text-xs font-bold uppercase tracking-wider text-violet-400">
                    New Ingredient
                  </h3>
                  <div>
                    <label className="mb-1 block text-[10px] uppercase text-white/40">Name</label>
                    <input
                      type="text"
                      value={newIngredient.name}
                      onChange={(e) => setNewIngredient({ ...newIngredient, name: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] uppercase text-white/40">Origin</label>
                    <input
                      type="text"
                      value={newIngredient.origin}
                      onChange={(e) => setNewIngredient({ ...newIngredient, origin: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] uppercase text-white/40">Extraction</label>
                    <input
                      type="text"
                      value={newIngredient.extraction}
                      onChange={(e) => setNewIngredient({ ...newIngredient, extraction: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] uppercase text-white/40">Role</label>
                    <input
                      type="text"
                      value={newIngredient.role}
                      onChange={(e) => setNewIngredient({ ...newIngredient, role: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] uppercase text-white/40">Layer Position</label>
                    <select
                      value={newIngredient.layer}
                      onChange={(e) =>
                        setNewIngredient({
                          ...newIngredient,
                          layer: e.target.value as "top" | "heart" | "base",
                        })
                      }
                      className="w-full rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-sm focus:outline-none text-white font-medium"
                    >
                      <option value="top" className="text-black font-semibold">Top Note</option>
                      <option value="heart" className="text-black font-semibold">Heart Note</option>
                      <option value="base" className="text-black font-semibold">Base Note</option>
                    </select>
                  </div>
                  <div className="col-span-full">
                    <label className="mb-1 block text-[10px] uppercase text-white/40">Description</label>
                    <textarea
                      rows={2}
                      value={newIngredient.description}
                      onChange={(e) => setNewIngredient({ ...newIngredient, description: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-sm focus:outline-none resize-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddIngredient}
                    className="col-span-full mt-2 w-full rounded-xl border border-violet-500/20 bg-violet-500/10 py-3 text-sm font-semibold tracking-wider text-violet-300 uppercase hover:bg-violet-500/20 transition-all"
                  >
                    ✓ Add Ingredient to Profile
                  </button>
                </div>
              </div>

              {/* Section Narrative Copy */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl space-y-6">
                <h2 className="text-lg font-bold tracking-widest text-violet-300 uppercase">
                  Narrative Sections Copy
                </h2>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/5 bg-black/10 p-4">
                    <h3 className="mb-3 text-xs font-bold text-violet-400">Section 1 (Hero Overlay)</h3>
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Title</label>
                    <input
                      type="text"
                      value={section1.title}
                      onChange={(e) => setSection1({ ...section1, title: e.target.value })}
                      className="mb-2 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none"
                    />
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Subtitle</label>
                    <input
                      type="text"
                      value={section1.subtitle}
                      onChange={(e) => setSection1({ ...section1, subtitle: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="rounded-2xl border border-white/5 bg-black/10 p-4">
                    <h3 className="mb-3 text-xs font-bold text-violet-400">Section 2 (Scroll Block 1)</h3>
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Title</label>
                    <input
                      type="text"
                      value={section2.title}
                      onChange={(e) => setSection2({ ...section2, title: e.target.value })}
                      className="mb-2 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none"
                    />
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Subtitle</label>
                    <input
                      type="text"
                      value={section2.subtitle}
                      onChange={(e) => setSection2({ ...section2, subtitle: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="rounded-2xl border border-white/5 bg-black/10 p-4">
                    <h3 className="mb-3 text-xs font-bold text-violet-400">Section 3 (Scroll Block 2)</h3>
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Title</label>
                    <input
                      type="text"
                      value={section3.title}
                      onChange={(e) => setSection3({ ...section3, title: e.target.value })}
                      className="mb-2 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none"
                    />
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Subtitle</label>
                    <input
                      type="text"
                      value={section3.subtitle}
                      onChange={(e) => setSection3({ ...section3, subtitle: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="rounded-2xl border border-white/5 bg-black/10 p-4">
                    <h3 className="mb-3 text-xs font-bold text-violet-400">Section 4 (Scroll Footer)</h3>
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Title</label>
                    <input
                      type="text"
                      value={section4.title}
                      onChange={(e) => setSection4({ ...section4, title: e.target.value })}
                      className="mb-2 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none"
                    />
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Subtitle</label>
                    <input
                      type="text"
                      value={section4.subtitle}
                      onChange={(e) => setSection4({ ...section4, subtitle: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Details & Craftsmanship panels */}
              <div className="grid grid-cols-1 gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:grid-cols-2">
                <h2 className="col-span-full text-lg font-bold tracking-widest text-violet-300 uppercase">
                  Details & Craftsmanship Panels
                </h2>
                
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-violet-400">Product Details Block</h3>
                  <div>
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Section Title</label>
                    <input
                      type="text"
                      value={detailsSection.title}
                      onChange={(e) => setDetailsSection({ ...detailsSection, title: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Image Alt Description</label>
                    <input
                      type="text"
                      value={detailsSection.imageAlt}
                      onChange={(e) => setDetailsSection({ ...detailsSection, imageAlt: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Detailed Description</label>
                    <textarea
                      rows={3}
                      value={detailsSection.description}
                      onChange={(e) => setDetailsSection({ ...detailsSection, description: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none resize-none"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-violet-400">Craftsmanship Block</h3>
                  <div>
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Craftsmanship Title</label>
                    <input
                      type="text"
                      value={craftsmanshipSection.title}
                      onChange={(e) => setCraftsmanshipSection({ ...craftsmanshipSection, title: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[9px] uppercase text-white/40">Detailed Description</label>
                    <textarea
                      rows={5}
                      value={craftsmanshipSection.description}
                      onChange={(e) => setCraftsmanshipSection({ ...craftsmanshipSection, description: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs focus:outline-none resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Commercial Configuration */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl grid grid-cols-1 gap-6 sm:grid-cols-2">
                <h2 className="col-span-full text-lg font-bold tracking-widest text-violet-300 uppercase">
                  Commercial Display Options
                </h2>
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Display Price / Unit Label
                  </label>
                  <input
                    type="text"
                    value={buyNowSection.unit}
                    onChange={(e) => setBuyNowSection({ ...buyNowSection, unit: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div className="col-span-full">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Delivery Promise Note
                  </label>
                  <input
                    type="text"
                    value={buyNowSection.deliveryPromise}
                    onChange={(e) => setBuyNowSection({ ...buyNowSection, deliveryPromise: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div className="col-span-full">
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/45">
                    Return & Sample Policy
                  </label>
                  <textarea
                    rows={2}
                    value={buyNowSection.returnPolicy}
                    onChange={(e) => setBuyNowSection({ ...buyNowSection, returnPolicy: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm focus:border-violet-500 focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* Submit / Operations buttons */}
              <div className="flex gap-4">
                {isEditing && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="flex-1 rounded-full border border-white/20 bg-transparent py-4 text-base font-bold tracking-widest uppercase hover:bg-white/10 transition-all active:scale-[0.99]"
                  >
                    Cancel
                  </button>
                )}
                
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex-2 rounded-full py-4 text-base font-bold tracking-widest uppercase transition-all duration-300 ${
                    isEditing ? "flex-1" : "w-full"
                  } ${
                    loading
                      ? "bg-violet-600/50 text-white/50 cursor-not-allowed"
                      : "glow-btn bg-violet-600 hover:bg-violet-700 text-white active:scale-[0.99]"
                  }`}
                  id="admin-submit-btn"
                >
                  {loading
                    ? isEditing
                      ? "Updating Product..."
                      : "Registering Fragrance..."
                    : isEditing
                    ? "Save Product Changes →"
                    : "Publish Fragrance to Database →"}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Global Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md">
            <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-white/5" />
              <div className="absolute inset-0 rounded-full border-4 border-t-violet-400 border-r-indigo-400 animate-spin" />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-violet-400 animate-pulse">
              Workspace upload server
            </p>
            <h3 className="mt-2 text-xl font-light text-white/90">{statusMessage}</h3>
            <p className="mt-2 text-xs text-white/45">Please keep this browser window open</p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
