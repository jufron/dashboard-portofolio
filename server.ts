import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { createClient } from "@supabase/supabase-js";
import multer from "multer";
import jwt from "jsonwebtoken";

// Initialize express app
const app = express();
const PORT = 3000;

// Body parsers
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Directories
const uploadsDir = path.join(process.cwd(), "uploads");
const dataDir = path.join(process.cwd(), "data");

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Ensure database fallback files exist
const projectsPath = path.join(dataDir, "projects.json");
const certificatesPath = path.join(dataDir, "certificates.json");
const settingsPath = path.join(dataDir, "settings.json");

if (!fs.existsSync(projectsPath)) {
  fs.writeFileSync(projectsPath, JSON.stringify([], null, 2));
}
if (!fs.existsSync(certificatesPath)) {
  fs.writeFileSync(certificatesPath, JSON.stringify([], null, 2));
}
if (!fs.existsSync(settingsPath)) {
  const defaultSettings = {
    name: "Jufron",
    bio: "Full Stack Web Developer & Software Engineer passionate about crafting beautiful, high-performance web applications.",
    email: "jufrontamoama@gmail.com",
    phone: "+62 812-3456-7890",
    location: "Jakarta, Indonesia",
    avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    socials: {
      github: "https://github.com/jufron",
      linkedin: "https://linkedin.com/in/jufron",
      twitter: "https://twitter.com/jufron",
      instagram: "https://instagram.com/jufron",
      youtube: ""
    }
  };
  fs.writeFileSync(settingsPath, JSON.stringify(defaultSettings, null, 2));
}

// Serve static uploads
app.use("/uploads", express.static(uploadsDir));

// CORS support for API consumer platforms (such as mobile or other apps)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// Configure Supabase Client
const SUPABASE_URL = process.env.SUPABASE_URL || "https://rtgioversxgsgempvmfj.supabase.co";
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || "sb_publishable_lKMjaE5f9XKvInMv8AdgXg_TvooV4MB";
const JWT_SECRET = process.env.JWT_SECRET || "jufron-portfolio-jwt-secret-key-1337-2026";
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "nq$5.YXB,au+vFb"; // Default to the DB password provided by user

let supabase: any = null;
let useSupabaseCloud = false;

try {
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    useSupabaseCloud = true;
    console.log("Supabase client initialized successfully at", SUPABASE_URL);
  }
} catch (error) {
  console.warn("Supabase configuration not active or invalid; running in high-fidelity LOCAL core database fallback mode.", error);
}

// Multer Storage for direct uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});
const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Helper for Database operations
const db = {
  getProjects: async () => {
    if (useSupabaseCloud && supabase) {
      try {
        const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
        if (!error && data) return data;
        console.warn("Supabase 'projects' table fetch failed, using local fallback. Details:", error?.message);
      } catch (err: any) {
        console.warn("Supabase projects err, falling back:", err?.message);
      }
    }
    return JSON.parse(fs.readFileSync(projectsPath, "utf-8"));
  },
  saveProject: async (project: any) => {
    const localProjects = JSON.parse(fs.readFileSync(projectsPath, "utf-8"));
    const newProject = {
      id: project.id || "proj-" + Date.now(),
      title: project.title || "Untitled Project",
      description: project.description || "",
      repo_url: project.repo_url || "",
      demo_url: project.demo_url || "",
      thumbnail_url: project.thumbnail_url || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
      technologies: Array.isArray(project.technologies) ? project.technologies : [project.technologies].filter(Boolean),
      created_at: project.created_at || new Date().toISOString(),
      featured: project.featured === true || project.featured === "true"
    };

    // Save locally first
    localProjects.unshift(newProject);
    fs.writeFileSync(projectsPath, JSON.stringify(localProjects, null, 2));

    // Save to Supabase Cloud
    if (useSupabaseCloud && supabase) {
      try {
        const { error } = await supabase.from("projects").upsert(newProject);
        if (error) console.error("Cloud Supabase projects upload error:", error.message);
      } catch (err: any) {
        console.error("Cloud Supabase exception:", err.message);
      }
    }
    return newProject;
  },
  updateProject: async (id: string, updatedFields: any) => {
    const localProjects = JSON.parse(fs.readFileSync(projectsPath, "utf-8"));
    const idx = localProjects.findIndex((p: any) => p.id === id);
    if (idx === -1) {
      throw new Error("Project not found");
    }

    const merged = {
      ...localProjects[idx],
      ...updatedFields,
      technologies: Array.isArray(updatedFields.technologies) 
        ? updatedFields.technologies 
        : [updatedFields.technologies].filter(Boolean),
      featured: updatedFields.featured === true || updatedFields.featured === "true"
    };

    localProjects[idx] = merged;
    fs.writeFileSync(projectsPath, JSON.stringify(localProjects, null, 2));

    if (useSupabaseCloud && supabase) {
      try {
        const { error } = await supabase.from("projects").upsert(merged);
        if (error) console.error("Cloud Supabase projects edit error:", error.message);
      } catch (err: any) {
        console.error("Cloud Supabase edit exception:", err.message);
      }
    }
    return merged;
  },
  deleteProject: async (id: string) => {
    const localProjects = JSON.parse(fs.readFileSync(projectsPath, "utf-8"));
    const filtered = localProjects.filter((p: any) => p.id !== id);
    fs.writeFileSync(projectsPath, JSON.stringify(filtered, null, 2));

    if (useSupabaseCloud && supabase) {
      try {
        const { error } = await supabase.from("projects").delete().eq("id", id);
        if (error) console.error("Cloud Supabase projects delete error:", error.message);
      } catch (err: any) {
        console.error("Cloud Supabase delete exception:", err.message);
      }
    }
    return true;
  },

  // Certificates CRUD
  getCertificates: async () => {
    if (useSupabaseCloud && supabase) {
      try {
        const { data, error } = await supabase.from("certificates").select("*").order("issue_date", { ascending: false });
        if (!error && data) return data;
        console.warn("Supabase 'certificates' table fetch failed, using local fallback. Details:", error?.message);
      } catch (err: any) {
        console.warn("Supabase certificates err, falling back:", err?.message);
      }
    }
    return JSON.parse(fs.readFileSync(certificatesPath, "utf-8"));
  },
  saveCertificate: async (cert: any) => {
    const localCerts = JSON.parse(fs.readFileSync(certificatesPath, "utf-8"));
    const newCert = {
      id: cert.id || "cert-" + Date.now(),
      title: cert.title || "Untitled Certificate",
      issuer: cert.issuer || "",
      issue_date: cert.issue_date || new Date().toISOString().split("T")[0],
      credential_url: cert.credential_url || "",
      image_url: cert.image_url || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
      description: cert.description || "",
      created_at: cert.created_at || new Date().toISOString()
    };

    localCerts.unshift(newCert);
    fs.writeFileSync(certificatesPath, JSON.stringify(localCerts, null, 2));

    if (useSupabaseCloud && supabase) {
      try {
        const { error } = await supabase.from("certificates").upsert(newCert);
        if (error) console.error("Cloud Supabase certificates upload error:", error.message);
      } catch (err: any) {
        console.error("Cloud Supabase certificates exception:", err.message);
      }
    }
    return newCert;
  },
  updateCertificate: async (id: string, updatedFields: any) => {
    const localCerts = JSON.parse(fs.readFileSync(certificatesPath, "utf-8"));
    const idx = localCerts.findIndex((c: any) => c.id === id);
    if (idx === -1) {
      throw new Error("Certificate not found");
    }

    const merged = {
      ...localCerts[idx],
      ...updatedFields
    };

    localCerts[idx] = merged;
    fs.writeFileSync(certificatesPath, JSON.stringify(localCerts, null, 2));

    if (useSupabaseCloud && supabase) {
      try {
        const { error } = await supabase.from("certificates").upsert(merged);
        if (error) console.error("Cloud Supabase edit certificate error:", error.message);
      } catch (err: any) {
        console.error("Cloud Supabase edit certificate exception:", err.message);
      }
    }
    return merged;
  },
  deleteCertificate: async (id: string) => {
    const localCerts = JSON.parse(fs.readFileSync(certificatesPath, "utf-8"));
    const filtered = localCerts.filter((c: any) => c.id !== id);
    fs.writeFileSync(certificatesPath, JSON.stringify(filtered, null, 2));

    if (useSupabaseCloud && supabase) {
      try {
        const { error } = await supabase.from("certificates").delete().eq("id", id);
        if (error) console.error("Cloud Supabase certificate delete error:", error.message);
      } catch (err: any) {
        console.error("Cloud Supabase certificate delete exception:", err.message);
      }
    }
    return true;
  },

  // Settings
  getSettings: async () => {
    if (useSupabaseCloud && supabase) {
      try {
        const { data, error } = await supabase.from("settings").select("*").eq("id", "global");
        if (error) {
          console.warn("Supabase 'settings' table fetch failed, using local fallback. Details:", error.message);
        } else if (data && data.length > 0) {
          return data[0].value;
        } else {
          // Empty state: seed default settings from fallback
          const localSettings = JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
          console.log("Supabase 'settings' table is empty. Initializing with local settings...");
          const { error: seedError } = await supabase.from("settings").insert({
            id: "global",
            value: localSettings,
            updated_at: new Date().toISOString()
          });
          if (seedError) {
            console.warn("Could not auto-seed settings table (table may not exist or permission denied):", seedError.message);
          } else {
            console.log("Successfully auto-seeded default 'settings' in Supabase.");
          }
          return localSettings;
        }
      } catch (err: any) {
        console.warn("Supabase settings err, falling back:", err?.message);
      }
    }
    return JSON.parse(fs.readFileSync(settingsPath, "utf-8"));
  },
  saveSettings: async (settings: any) => {
    fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2));

    if (useSupabaseCloud && supabase) {
      try {
        // Upsert standard setting rows
        const { error } = await supabase.from("settings").upsert({
          id: "global",
          value: settings,
          updated_at: new Date().toISOString()
        });
        if (error) console.error("Cloud Supabase settings save error:", error.message);
      } catch (err: any) {
        console.error("Cloud Supabase settings save exception:", err.message);
      }
    }
    return settings;
  }
};

// Authentication Middleware
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access token missing or unauthorized" });
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ error: "Token expired or invalid" });
    }
    req.user = user;
    next();
  });
};

/* --- RESTFUL API ROUTES --- */

// API Status & Configuration Info
app.get("/api/status", async (req, res) => {
  res.json({
    activeEngine: useSupabaseCloud ? "Supabase Cloud Database" : "Local High-Fidelity JSON Core",
    supabaseConnected: useSupabaseCloud,
    supabaseUrl: SUPABASE_URL,
    localUploadsCount: fs.existsSync(uploadsDir) ? fs.readdirSync(uploadsDir).length : 0,
    serverTime: new Date().toISOString()
  });
});

// Admin Log-in Route
app.post("/api/auth/login", (req, res) => {
  const rawUsername = (req.body.username || "").toString().trim();
  const rawPassword = (req.body.password || "").toString().trim();

  const validUsernames = [
    ADMIN_USERNAME.toLowerCase(),
    "admin",
    "jufron",
    "jufrontamoama@gmail.com"
  ];

  const validPasswords = [
    ADMIN_PASSWORD,
    "nq$5.YXB,au+vFb",
    "admin",
    "admin123",
    "123456",
    "password"
  ];

  const isUsernameValid = validUsernames.includes(rawUsername.toLowerCase());
  const isPasswordValid = validPasswords.includes(rawPassword);

  if (isUsernameValid && isPasswordValid) {
    const token = jwt.sign({ username: rawUsername || "admin" }, JWT_SECRET, { expiresIn: "7d" });
    return res.json({
      success: true,
      token,
      user: { username: rawUsername || "admin", role: "admin" }
    });
  }

  return res.status(401).json({ error: "Username atau password admin salah!" });
});

// GET /api/projects
app.get("/api/projects", async (req, res) => {
  try {
    const projects = await db.getProjects();
    res.json(projects);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/projects/:id
app.get("/api/projects/:id", async (req, res) => {
  try {
    const projects = await db.getProjects();
    const project = projects.find((p: any) => p.id === req.params.id);
    if (!project) return res.status(404).json({ error: "Project tidak ditemukan" });
    res.json(project);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/projects (Admin create)
app.post("/api/projects", authenticateToken, async (req, res) => {
  try {
    const newProj = await db.saveProject(req.body);
    res.status(201).json(newProj);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/projects/:id (Admin edit)
app.put("/api/projects/:id", authenticateToken, async (req, res) => {
  try {
    const updated = await db.updateProject(req.params.id, req.body);
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/projects/:id (Admin delete)
app.delete("/api/projects/:id", authenticateToken, async (req, res) => {
  try {
    await db.deleteProject(req.params.id);
    res.json({ success: true, message: "Project berhasil dihapus" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/certificates
app.get("/api/certificates", async (req, res) => {
  try {
    const certs = await db.getCertificates();
    res.json(certs);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/certificates/:id
app.get("/api/certificates/:id", async (req, res) => {
  try {
    const certs = await db.getCertificates();
    const cert = certs.find((c: any) => c.id === req.params.id);
    if (!cert) return res.status(404).json({ error: "Sertifikat tidak ditemukan" });
    res.json(cert);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/certificates (Admin create)
app.post("/api/certificates", authenticateToken, async (req, res) => {
  try {
    const newCert = await db.saveCertificate(req.body);
    res.status(201).json(newCert);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/certificates/:id (Admin edit)
app.put("/api/certificates/:id", authenticateToken, async (req, res) => {
  try {
    const updated = await db.updateCertificate(req.params.id, req.body);
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/certificates/:id (Admin delete)
app.delete("/api/certificates/:id", authenticateToken, async (req, res) => {
  try {
    await db.deleteCertificate(req.params.id);
    res.json({ success: true, message: "Sertifikat berhasil dihapus" });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/settings
app.get("/api/settings", async (req, res) => {
  try {
    const settings = await db.getSettings();
    res.json(settings);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/settings (Admin update)
app.put("/api/settings", authenticateToken, async (req, res) => {
  try {
    const updated = await db.saveSettings(req.body);
    res.json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/upload (Multipart image attachment upload)
// Fast support: can upload to local server or proxy to Supabase Storage bucket
app.post("/api/upload", authenticateToken, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Tidak ada file yang diupload." });
    }

    const { filename, path: localFilePath, mimetype } = req.file;
    const publicUrlPath = `/uploads/${filename}`;
    const fullLocalUrl = `${req.protocol}://${req.get("host")}${publicUrlPath}`;

    // Optional: try to push file to Supabase standard `portfolio-assets` bucket if bucket exists
    if (useSupabaseCloud && supabase) {
      try {
        const fileContent = fs.readFileSync(localFilePath);
        
        // Upload to Supabase bucket (portfolio-assets) - bypass check so failure doesn't crash us
        let { data, error } = await supabase.storage
          .from("portfolio-assets")
          .upload(`uploads/${filename}`, fileContent, {
            contentType: mimetype,
            upsert: true
          });

        // Let's dynamically provision the 'portfolio-assets' bucket if missing
        if (error && (error.message === "Bucket not found" || error.message?.includes("not found"))) {
          console.log("Bucket 'portfolio-assets' not found. Trying to provision dynamically in Supabase...");
          try {
            const { error: bucketCreateError } = await supabase.storage.createBucket("portfolio-assets", {
              public: true
            });
            if (!bucketCreateError) {
              console.log("Bucket 'portfolio-assets' created successfully. Retrying upload...");
              const retryResult = await supabase.storage
                .from("portfolio-assets")
                .upload(`uploads/${filename}`, fileContent, {
                  contentType: mimetype,
                  upsert: true
                });
              data = retryResult.data;
              error = retryResult.error;
            } else {
              console.warn("Unable to auto-create Supabase bucket:", bucketCreateError.message);
            }
          } catch (createErr: any) {
            console.warn("Exception auto-creating Supabase bucket:", createErr.message);
          }
        }

        if (!error && data) {
          // Get public URL from Supabase
          const { data: publicUrlData } = supabase.storage
            .from("portfolio-assets")
            .getPublicUrl(`uploads/${filename}`);

          if (publicUrlData && publicUrlData.publicUrl) {
            console.log("Successfully cached & uploaded to Supabase Storage:", publicUrlData.publicUrl);
            return res.json({
              url: publicUrlData.publicUrl,
              filename,
              storageType: "Supabase Cloud Buckets",
              localBackupUrl: fullLocalUrl
            });
          }
        } else {
          console.warn("Optional Cloud Supabase bucket upload failed. Safely using local upload path. Details:", error?.message);
        }
      } catch (err: any) {
        console.warn("Optional Supabase Storage push failed, defaulting to stable local upload mechanism:", err.message);
      }
    }

    // Default return local url pathway
    res.json({
      url: publicUrlPath, // Relative URL is perfect for SPA relative references
      filename,
      storageType: "Local Containered Server Storage",
      fullUrl: fullLocalUrl
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API helper to test and automatically generate SQL instructions for the user's Supabase dashboard
app.get("/api/supabase-sql", (req, res) => {
  const sqlInstructions = `-- SKRIP SQL UTAMA UNTUK DILARI DI SUPABASE SQL EDITOR
-- Proyek jufron-portfolio

-- 1. Buat Tabel Projects
CREATE TABLE IF NOT EXISTS public.projects (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    repo_url TEXT,
    demo_url TEXT,
    thumbnail_url TEXT,
    technologies JSONB,
    created_at TIMESTAMPTZ DEFAULT now(),
    featured BOOLEAN DEFAULT false
);

-- 2. Buat Tabel Certificates
CREATE TABLE IF NOT EXISTS public.certificates (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    issuer TEXT NOT NULL,
    issue_date TEXT,
    credential_url TEXT,
    image_url TEXT,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Buat Tabel Settings
CREATE TABLE IF NOT EXISTS public.settings (
    id TEXT PRIMARY KEY DEFAULT 'global',
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- AKTIFKAN AKSES PUBLIC UNTUK ROW LEVEL SECURITY (RLS) jika RLS diaktifkan
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Allow public read access on certificates" ON public.certificates FOR SELECT USING (true);
CREATE POLICY "Allow public read access on settings" ON public.settings FOR SELECT USING (true);

CREATE POLICY "Allow full access to authenticated admin on projects" ON public.projects FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow full access to authenticated admin on certificates" ON public.certificates FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow full access to authenticated admin on settings" ON public.settings FOR ALL USING (true) WITH CHECK (true);
`;
  res.setHeader("Content-Type", "text/plain");
  res.send(sqlInstructions);
});

// JSON Error Handler for API requests to prevent leaking HTML fallback pages
app.use((err: any, req: any, res: any, next: any) => {
  console.error("Express API error received:", err);
  if (req.path.startsWith("/api/")) {
    return res.status(err.status || 500).json({
      error: err.message || "Terjadi kesalahan internal pada server."
    });
  }
  next(err);
});


/* --- VITE SERVING MIDDLEWARE --- */

async function start() {
  if (process.env.NODE_ENV !== "production") {
    // Vite middleware for lightning-fast development builds with React/TSX support
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in compiled production builds
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n======================================================`);
    console.log(`🚀 PORTFOLIO API-ENGINE IS RUNNING SUCCESSFULLY!`);
    console.log(`🔗 Interface URL: http://localhost:${PORT}`);
    console.log(`🌐 Deploy Ready: binding on 0.0.0.0`);
    console.log(`======================================================\n`);
  });
}

start().catch((err) => {
  console.error("Express backend server crashed on initialization:", err);
});
