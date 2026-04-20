import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import {
  ShoppingCart, Search, X, ChevronRight, ChevronDown, Star, MapPin,
  Truck, Store, Package, BarChart3, TrendingUp, TrendingDown, AlertTriangle,
  Bell, Settings, Users, Eye, Heart, Plus, Minus, Filter, Grid3X3, List,
  ArrowUpRight, ArrowDownRight, Clock, CheckCircle, XCircle, RefreshCw,
  Layers, Droplets, PaintBucket, Hammer, Shield, Thermometer, Building2,
  LayoutGrid, Home, FileText, CreditCard, Box, Activity, Warehouse,
  ArrowLeftRight, DollarSign, PieChart, Calendar, ChevronLeft, Zap,
  BookOpen, ShoppingBag, Repeat, ClipboardList, BadgeCheck, Globe,
  Wrench, CircleDot, MoreHorizontal, Download, Maximize2, Info,
  ArrowRight, Sparkles, Target, Award, ShieldCheck, BarChart2,
  Gauge, Receipt, PackageOpen, Shapes, Pipette, Paintbrush,
  HardHat, Ruler, Blocks, CircleAlert, ExternalLink, SlidersHorizontal,
  LayoutDashboard, Factory, Truck as TruckIcon, Banknote, Coins
} from "lucide-react";

// ═══════════════════════════════════════════════
// DESIGN SYSTEM
// ═══════════════════════════════════════════════
const C = {
  koma: "#18B7D2", komaDark: "#0E8FA6", komaLight: "#E6F8FB", komaDeep: "#0A6B7F",
  mint: "#6BC0AA", mintDark: "#4A9A84", mintLight: "#E8F5F0",
  dark: "#1D1D1B", dark2: "#2A2A28", dark3: "#3A3A38",
  g: "#6B7280", gL: "#9CA3AF", gUL: "#F3F4F6", gB: "#E5E7EB",
  w: "#FFFFFF", bg: "#F8F9FB",
  danger: "#EF4444", dangerL: "#FEF2F2",
  warn: "#F59E0B", warnL: "#FFFBEB",
  ok: "#10B981", okL: "#ECFDF5",
  lpb: "#E8730E", lpbD: "#C55F0A", lpbL: "#FFF3E8", lpbUL: "#FFFAF5",
  trop: "#1B8C4F", tropL: "#E8F5ED",
  sor: "#2563EB", sorL: "#EFF6FF",
  gold: "#B8860B",
};

const font = "'Outfit', 'DM Sans', -apple-system, sans-serif";
const fontLink = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap";

// ═══════════════════════════════════════════════
// REAL LPB PRODUCT DATA (from Excel)
// ═══════════════════════════════════════════════
const LPB_PRODUCTS = [
  { id:"lp1", name:"HYDROL BIDON 5L", ref:"HYDROL", brand:"Beissier", price:35000, pricePro:28000, unit:"Bidon 5L", cat:"Traitement humidité", sub:"Hydrofuge", usage:["Murs humides","Soubassements","Façades"], advantages:["Pénétration profonde","Incolore","Séchage 4h","Intérieur/extérieur"], stock:{ag1:28,ag2:15,ag3:42,ag4:22}, rating:4.8, reviews:134, proOnly:false, badge:"Best-seller", rendement:"5-8 m²/L", sechage:"4h", supports:["Béton","Pierre","Brique","Parpaing"], colorKey:"#0EA5E9", techDocs:["Fiche technique","Fiche sécurité"] },
  { id:"lp2", name:"HYDROL BIDON 10L", ref:"HYDROL", brand:"Beissier", price:60000, pricePro:48000, unit:"Bidon 10L", cat:"Traitement humidité", sub:"Hydrofuge", usage:["Murs humides","Soubassements","Caves"], advantages:["Format économique","Pénétration profonde","Incolore"], stock:{ag1:18,ag2:8,ag3:35,ag4:14}, rating:4.8, reviews:89, proOnly:false, badge:null, rendement:"5-8 m²/L", sechage:"4h", supports:["Béton","Pierre","Brique"], colorKey:"#0EA5E9" },
  { id:"lp3", name:"HYDROL NF1 BIDON 5L", ref:"HYDROL NF1", brand:"Beissier", price:27500, pricePro:22000, unit:"Bidon 5L", cat:"Traitement humidité", sub:"Hydrofuge NF", usage:["Fondations","Murs enterrés","Sous-sols"], advantages:["Certifié NF","Haute concentration","Longue durée"], stock:{ag1:30,ag2:12,ag3:48,ag4:20}, rating:4.7, reviews:67, proOnly:false, badge:null, rendement:"4-6 m²/L", sechage:"6h", supports:["Béton","Parpaing"], colorKey:"#0EA5E9" },
  { id:"lp4", name:"BEISSIER DELTAFIX BIDON 5L", ref:"DELTAFIX", brand:"Beissier", price:45000, pricePro:36000, unit:"Bidon 5L", cat:"Étanchéité", sub:"Primaire d'accrochage", usage:["Terrasses","Balcons","Salles d'eau","Piscines"], advantages:["Bi-composant","Élasticité permanente","Résistance UV","Sans solvant"], stock:{ag1:8,ag2:3,ag3:22,ag4:15}, rating:4.9, reviews:56, proOnly:true, badge:"Pro", rendement:"3-5 m²/L", sechage:"12h", supports:["Béton","Ciment","Chape"], colorKey:"#6366F1" },
  { id:"lp5", name:"BEISSIER HYDROGRUND BIDON 10L", ref:"HYDROGRUND", brand:"Beissier", price:27450, pricePro:22000, unit:"Bidon 10L", cat:"Traitement humidité", sub:"Primaire régulateur", usage:["Murs humides","Avant enduit","Régulation porosité"], advantages:["Concentré dilutable","Pénétration profonde","Rendement élevé"], stock:{ag1:22,ag2:10,ag3:38,ag4:18}, rating:4.6, reviews:47, proOnly:false, badge:null, rendement:"8-12 m²/L", sechage:"2h", supports:["Tous supports poreux"], colorKey:"#0EA5E9" },
  { id:"lp6", name:"PLAQUE HYDRO BA13 1.2x2.5M", ref:"BA13 HYDRO", brand:"LPB", price:12500, pricePro:9800, unit:"Plaque", cat:"Cloisons & plafonds", sub:"Plaque hydrofuge", usage:["Salle de bain","Cuisine","Pièces humides"], advantages:["Résistance humidité","Bords amincis","Standard NF"], stock:{ag1:120,ag2:85,ag3:200,ag4:95}, rating:4.5, reviews:201, proOnly:false, badge:null, colorKey:"#8B5CF6" },
  { id:"lp7", name:"PLAQUES BA15 ISOPHONIQUE 1.2x2.0M", ref:"BA15 PHONIC", brand:"LPB", price:16000, pricePro:12800, unit:"Plaque", cat:"Cloisons & plafonds", sub:"Plaque phonique", usage:["Cloisons séparatives","Faux plafonds","Doublages"], advantages:["Haute densité acoustique","Affaiblissement +3dB","Bords amincis"], stock:{ag1:90,ag2:60,ag3:150,ag4:75}, rating:4.6, reviews:156, proOnly:false, badge:null, colorKey:"#8B5CF6" },
  { id:"lp8", name:"PLAQUE BA15 COUPE FEU 1.2x2.0M", ref:"PLAQUE FLAMME", brand:"LPB", price:16000, pricePro:12800, unit:"Plaque", cat:"Cloisons & plafonds", sub:"Plaque coupe-feu", usage:["Gaines techniques","Locaux à risques","Cages escalier"], advantages:["Résistance feu EI60","Haute densité","Pose standard"], stock:{ag1:45,ag2:30,ag3:80,ag4:40}, rating:4.4, reviews:34, proOnly:true, badge:"Pro", colorKey:"#EF4444" },
  { id:"lp9", name:"RAIL R48 / 3M", ref:"RAIL R48", brand:"LPB", price:3000, pricePro:2400, unit:"Barre 3m", cat:"Ossatures métalliques", sub:"Rails", usage:["Cloisons distributives","Cloisons séparatives"], advantages:["Acier galvanisé Z275","Perforations câbles","Compatible universel"], stock:{ag1:340,ag2:180,ag3:520,ag4:290}, rating:4.4, reviews:178, proOnly:false, badge:null, colorKey:"#64748B" },
  { id:"lp10", name:"RAIL R70 / 3M", ref:"RAIL R70", brand:"LPB", price:6000, pricePro:4800, unit:"Barre 3m", cat:"Ossatures métalliques", sub:"Rails", usage:["Cloisons séparatives","Doublages épais"], advantages:["Grande largeur","Haute rigidité","Galvanisé"], stock:{ag1:180,ag2:95,ag3:280,ag4:150}, rating:4.3, reviews:92, proOnly:false, badge:null, colorKey:"#64748B" },
  { id:"lp11", name:"MONTANT M48 / 3M", ref:"MONTANT M48", brand:"LPB", price:3500, pricePro:2800, unit:"Barre 3m", cat:"Ossatures métalliques", sub:"Montants", usage:["Cloisons","Contre-cloisons","Doublages"], advantages:["Profil C stable","Perforations H","Compatible R48"], stock:{ag1:280,ag2:150,ag3:420,ag4:240}, rating:4.5, reviews:145, proOnly:false, badge:null, colorKey:"#64748B" },
  { id:"lp12", name:"FOURRURE T47 / 3M", ref:"FOURRURE F530", brand:"LPB", price:3000, pricePro:2400, unit:"Barre 3m", cat:"Ossatures métalliques", sub:"Fourrures", usage:["Faux plafonds","Habillages","Contre-cloisons"], advantages:["Profil oméga","Galvanisé Z275","Clips universels"], stock:{ag1:260,ag2:140,ag3:380,ag4:210}, rating:4.4, reviews:113, proOnly:false, badge:null, colorKey:"#64748B" },
  { id:"lp13", name:"BEISSIER PEINTURE LOTUSAN SEAU 15L", ref:"LOTUSAN", brand:"Beissier", price:125000, pricePro:100000, unit:"Seau 15L", cat:"Peintures techniques", sub:"Façade premium", usage:["Façades neuves","Rénovation façade"], advantages:["Effet lotus autonettoyant","15 ans protection","Anti-algues","Perméable vapeur"], stock:{ag1:6,ag2:4,ag3:18,ag4:10}, rating:4.9, reviews:43, proOnly:false, badge:"Premium", rendement:"6-8 m²/L", sechage:"6h", supports:["Enduit","Béton","Ancien revêtement"], colorKey:"#10B981" },
  { id:"lp14", name:"BEISSIER PEINTURE SATINADO BLANC 15L", ref:"BETA SATINADO", brand:"Beissier", price:103500, pricePro:82800, unit:"Seau 15L", cat:"Peintures techniques", sub:"Intérieur satiné", usage:["Murs intérieurs","Boiseries","Plafonds"], advantages:["Monocouche haute opacité","Lessivable classe 1","Séchage 1h","Sans odeur"], stock:{ag1:35,ag2:28,ag3:55,ag4:42}, rating:4.7, reviews:128, proOnly:false, badge:null, rendement:"10-12 m²/L", sechage:"1h", supports:["Plâtre","BA13","Bois","Ancien fonds"], colorKey:"#10B981" },
  { id:"lp15", name:"BEISSIER PEINTURE BETA REFORZADO BLANC 15L", ref:"BETA REFORZADO", brand:"Beissier", price:65000, pricePro:52000, unit:"Seau 15L", cat:"Peintures techniques", sub:"Façade renforcée", usage:["Façades","Murs extérieurs","Soubassements"], advantages:["Haute résistance","Anti-fissures","Imperméable","Perméable vapeur"], stock:{ag1:42,ag2:25,ag3:68,ag4:35}, rating:4.5, reviews:87, proOnly:false, badge:null, rendement:"8-10 m²/L", sechage:"4h", supports:["Enduit","Béton","Parpaing"], colorKey:"#10B981" },
  { id:"lp16", name:"BEISSIER PEINTURE BETA ELASTIQUE BLANC 15L", ref:"BETA ELASTIC", brand:"Beissier", price:90000, pricePro:72000, unit:"Seau 15L", cat:"Peintures techniques", sub:"Façade élastique", usage:["Façades fissurées","Rénovation","Murs exposés"], advantages:["Élasticité permanente","Pont fissures 2mm","Imperméable","Respirant"], stock:{ag1:12,ag2:8,ag3:25,ag4:14}, rating:4.8, reviews:52, proOnly:false, badge:"Premium", rendement:"6-8 m²/L", sechage:"6h", supports:["Enduit fissuré","RPE","Ancien revêtement"], colorKey:"#10B981" },
  { id:"lp17", name:"BEISSIER UNIVERSAL PRO SAC 20KG", ref:"UNIVERSAL PRO", brand:"Beissier", price:26000, pricePro:20800, unit:"Sac 20kg", cat:"Enduits techniques", sub:"Rebouchage", usage:["Rebouchage fissures","Joints plaques","Finition"], advantages:["Prêt à l'emploi","Multi-supports","Ponçage facile","Faible retrait"], stock:{ag1:56,ag2:42,ag3:88,ag4:61}, rating:4.6, reviews:234, proOnly:false, badge:"Best-seller", colorKey:"#F59E0B" },
  { id:"lp18", name:"BESSIER BETON REPAIR SAC 15KG", ref:"BETON REPAIR", brand:"Beissier", price:22500, pricePro:18000, unit:"Sac 15kg", cat:"Enduits techniques", sub:"Réparation béton", usage:["Réparation béton","Ragréage","Reconstitution"], advantages:["Haute adhérence","Résistance mécanique","Prise rapide"], stock:{ag1:35,ag2:22,ag3:55,ag4:30}, rating:4.5, reviews:67, proOnly:false, badge:null, colorKey:"#F59E0B" },
  { id:"lp19", name:"BEISSIER MORTIER IMPERMEABLE 20KG", ref:"MORTIER IMPERM.", brand:"Beissier", price:25000, pricePro:20000, unit:"Sac 20kg", cat:"Étanchéité", sub:"Mortier étanche", usage:["Murs enterrés","Fondations","Bassins","Réservoirs"], advantages:["Pression positive/négative","Résistance sulfates","Certifié eau potable"], stock:{ag1:32,ag2:18,ag3:55,ag4:28}, rating:4.7, reviews:78, proOnly:true, badge:"Pro", rendement:"1.5 kg/m²/mm", sechage:"24h", supports:["Béton","Parpaing","Pierre"], colorKey:"#6366F1" },
  { id:"lp20", name:"BEISSIER LISOMAT STOP GOTERAS BLANC 15L", ref:"STOP GOTERAS", brand:"Beissier", price:75900, pricePro:60720, unit:"Seau 15L", cat:"Étanchéité", sub:"Étanchéité toiture", usage:["Toitures terrasses","Balcons","Acrotères","Gouttières"], advantages:["Élastique","Anti-UV","Réparation fissures","Application directe"], stock:{ag1:10,ag2:5,ag3:20,ag4:12}, rating:4.8, reviews:45, proOnly:false, badge:"Premium", rendement:"1-1.5 kg/m²/couche", sechage:"8h", supports:["Béton","Métal","Fibrociment"], colorKey:"#6366F1" },
  { id:"lp21", name:"VIS 25 Pour plaques Paquet 1000", ref:"VIS TTPC 25", brand:"LPB", price:8500, pricePro:6800, unit:"Paquet 1000", cat:"Accessoires chantier", sub:"Visserie", usage:["Fixation BA13","Cloisons sèches"], advantages:["Auto-perceuse","Phosphatée","PH2"], stock:{ag1:180,ag2:95,ag3:280,ag4:150}, rating:4.5, reviews:256, proOnly:false, badge:null, colorKey:"#78716C" },
  { id:"lp22", name:"LAINE DE VERRE 45mm URSA RLX 19.44m²", ref:"LAINE DE VERRE", brand:"URSA", price:52000, pricePro:41600, unit:"Rouleau 19.44m²", cat:"Isolation", sub:"Thermique", usage:["Isolation murs","Combles","Doublage cloisons"], advantages:["Lambda 0.035","Incombustible A1","Imputrescible","ACERMI"], stock:{ag1:48,ag2:20,ag3:75,ag4:35}, rating:4.4, reviews:89, proOnly:false, badge:null, colorKey:"#EC4899" },
  { id:"lp23", name:"FONDANAPP PROTECTION SOUBASSEMENT 1.5x20M", ref:"FONDANAPP", brand:"LPB", price:95000, pricePro:76000, unit:"Rouleau 30m²", cat:"Étanchéité", sub:"Protection soubassement", usage:["Soubassements","Murs enterrés","Fondations"], advantages:["Membrane drainante","Protection mécanique","Pose rapide"], stock:{ag1:8,ag2:4,ag3:15,ag4:7}, rating:4.6, reviews:23, proOnly:true, badge:"Pro", colorKey:"#6366F1" },
  { id:"lp24", name:"SUSPENTE SECABLE 400", ref:"SUSPENTE", brand:"LPB", price:800, pricePro:640, unit:"Pièce", cat:"Ossatures métalliques", sub:"Suspentes", usage:["Faux plafonds suspendus","Habillages"], advantages:["Sécable multi-hauteur","Acier galvanisé","Pose rapide"], stock:{ag1:500,ag2:300,ag3:800,ag4:400}, rating:4.3, reviews:167, proOnly:false, badge:null, colorKey:"#64748B" },
  { id:"lp25", name:"BANDE ARMEE RLX 30M", ref:"BANDE ARMEE", brand:"LPB", price:10000, pricePro:8000, unit:"Rouleau 30m", cat:"Accessoires chantier", sub:"Bandes", usage:["Angles","Renforts joints","Cloisons","Plafonds"], advantages:["Fibre de verre","Haute résistance","Anti-fissures"], stock:{ag1:101,ag2:50,ag3:160,ag4:80}, rating:4.4, reviews:98, proOnly:false, badge:null, colorKey:"#78716C" },
  { id:"lp26", name:"BESSIER STRONG FIX SAC 20KG", ref:"STRONG FIX", brand:"Beissier", price:13000, pricePro:10400, unit:"Sac 20kg", cat:"Enduits techniques", sub:"Colle", usage:["Collage plaques","Doublages","Carreaux de plâtre"], advantages:["Haute adhérence","Prise progressive","Multi-supports"], stock:{ag1:75,ag2:45,ag3:120,ag4:60}, rating:4.5, reviews:145, proOnly:false, badge:null, colorKey:"#F59E0B" },
  { id:"lp27", name:"CHEVILLE A FRAPPER 6/40 PAQUET 200", ref:"CHEVILLE", brand:"LPB", price:13000, pricePro:10400, unit:"Paquet 200", cat:"Accessoires chantier", sub:"Fixation", usage:["Fixation ossature","Rails au sol","Guides","Montage"], advantages:["Expansion fiable","Acier zingué","Tête fraisée"], stock:{ag1:90,ag2:55,ag3:140,ag4:70}, rating:4.3, reviews:87, proOnly:false, badge:null, colorKey:"#78716C" },
  { id:"lp28", name:"BEISSIER LISOMAT ANTI CONDENSATION 4L", ref:"ANTI CONDENSATION", brand:"Beissier", price:29500, pricePro:23600, unit:"Pot 4L", cat:"Traitement humidité", sub:"Anti-condensation", usage:["Pièces humides","Cuisine","Salle d'eau","Buanderie"], advantages:["Anti-moisissures","Anti-condensation","Thermo-isolant","Lessivable"], stock:{ag1:18,ag2:10,ag3:30,ag4:15}, rating:4.6, reviews:34, proOnly:false, badge:null, rendement:"8-10 m²/L", sechage:"4h", colorKey:"#0EA5E9" },
];

// TROPICAL & SOREPCO mock products
const TROPICAL_PRODUCTS = [
  { id:"tr1", name:"CIMENT CEM II 42.5 SAC 50KG", brand:"Cimencam", price:6500, pricePro:5200, unit:"Sac 50kg", cat:"Gros œuvre", sub:"Ciment", usage:["Fondations","Dalles","Murs porteurs"], advantages:["Haute résistance","Prise rapide","Polyvalent"], stock:{ag1:500,ag2:350}, rating:4.5, reviews:312, badge:"Best-seller", colorKey:"#78716C", partner:"TROPICAL" },
  { id:"tr2", name:"FER À BÉTON HA 10 BARRE 12M", brand:"SOSUCAM", price:4800, pricePro:3800, unit:"Barre 12m", cat:"Gros œuvre", sub:"Acier", usage:["Armature béton","Fondations","Poteaux","Poutres"], advantages:["HA500","Nervuré","Norme NF"], stock:{ag1:800,ag2:600}, rating:4.4, reviews:245, badge:null, colorKey:"#64748B", partner:"TROPICAL" },
  { id:"tr3", name:"BOIS CHEVRON 8x8 BARRE 5M", brand:"TROPICAL", price:8500, pricePro:6800, unit:"Barre 5m", cat:"Charpente & bois", sub:"Chevrons", usage:["Charpente","Coffrages","Supports"], advantages:["Bois traité","Section régulière","Résistant"], stock:{ag1:200,ag2:150}, rating:4.3, reviews:98, badge:null, colorKey:"#92400E", partner:"TROPICAL" },
  { id:"tr4", name:"TOLE BACACIER ONDULEE 0.35mm x 3M", brand:"TROPICAL", price:12000, pricePro:9600, unit:"Feuille 3m", cat:"Couverture", sub:"Tôles", usage:["Toiture","Couverture","Abris"], advantages:["Galvanisée","Anti-rouille","Légère"], stock:{ag1:300,ag2:220}, rating:4.2, reviews:167, badge:null, colorKey:"#DC2626", partner:"TROPICAL" },
  { id:"tr5", name:"SABLE GROSSIER M3", brand:"Local", price:35000, pricePro:28000, unit:"m³", cat:"Agrégats", sub:"Sable", usage:["Béton","Mortier","Remblai"], advantages:["Granulométrie contrôlée","Livraison chantier"], stock:{ag1:50,ag2:40}, rating:4.1, reviews:78, badge:null, colorKey:"#D97706", partner:"TROPICAL" },
  { id:"tr6", name:"BLOC PARPAING 15 CREUX", brand:"Local", price:350, pricePro:280, unit:"Pièce", cat:"Gros œuvre", sub:"Parpaings", usage:["Murs","Cloisons porteuses","Fondations"], advantages:["15cm épaisseur","Creux allégé","Standard"], stock:{ag1:5000,ag2:3500}, rating:4.3, reviews:456, badge:"Best-seller", colorKey:"#78716C", partner:"TROPICAL" },
  { id:"tr7", name:"GRAVIER CONCASSÉ 5/15 M3", brand:"Local", price:25000, pricePro:20000, unit:"m³", cat:"Agrégats", sub:"Gravier", usage:["Béton","Fondations","Drainage"], advantages:["Calibré","Concassé","Propreté contrôlée"], stock:{ag1:45,ag2:35}, rating:4.2, reviews:89, badge:null, colorKey:"#D97706", partner:"TROPICAL" },
  { id:"tr8", name:"PLANCHE COFFRAGE 30x3 BARRE 4M", brand:"TROPICAL", price:3500, pricePro:2800, unit:"Barre 4m", cat:"Charpente & bois", sub:"Planches", usage:["Coffrage","Étaiement","Supports temporaires"], advantages:["Bois résineux","Épaisseur 3cm","Économique"], stock:{ag1:400,ag2:300}, rating:4.0, reviews:134, badge:null, colorKey:"#92400E", partner:"TROPICAL" },
];

const SOREPCO_PRODUCTS = [
  { id:"so1", name:"ROBINET MITIGEUR ÉVIER CHROME", brand:"SOBIME", price:25000, pricePro:20000, unit:"Pièce", cat:"Robinetterie", sub:"Cuisine", usage:["Cuisine","Évier","Buanderie"], advantages:["Chrome brillant","Cartouche céramique","Garantie 5 ans"], stock:{ag1:45}, rating:4.6, reviews:78, badge:null, colorKey:"#2563EB", partner:"SOREPCO" },
  { id:"so2", name:"WC COMPLET À POSER CÉRAMIQUE", brand:"SOREPCO", price:95000, pricePro:76000, unit:"Kit complet", cat:"Sanitaire", sub:"WC", usage:["Salle d'eau","Toilettes"], advantages:["Céramique premium","Double chasse","Pose facile","Complet"], stock:{ag1:20}, rating:4.5, reviews:56, badge:null, colorKey:"#2563EB", partner:"SOREPCO" },
  { id:"so3", name:"WC SUSPENDU DESIGN", brand:"SOREPCO", price:250000, pricePro:200000, unit:"Kit complet", cat:"Sanitaire", sub:"WC suspendu", usage:["Salle de bain","WC design"], advantages:["Design moderne","Gain de place","Hygiénique","Bâti-support inclus"], stock:{ag1:8}, rating:4.8, reviews:23, badge:"Premium", colorKey:"#2563EB", partner:"SOREPCO" },
  { id:"so4", name:"PAROI DE DOUCHE COULISSANTE 80CM", brand:"SOREPCO", price:180000, pricePro:144000, unit:"Pièce", cat:"Douche", sub:"Parois", usage:["Salle de bain","Douche à l'italienne"], advantages:["Verre 6mm","Anti-calcaire","Profilé chrome","Coulissante"], stock:{ag1:12}, rating:4.7, reviews:34, badge:"Premium", colorKey:"#2563EB", partner:"SOREPCO" },
  { id:"so5", name:"TUBE MULTICOUCHE ROUGE RLX 100M", brand:"SOREPCO", price:90000, pricePro:72000, unit:"Rouleau 100m", cat:"Plomberie", sub:"Tubes", usage:["Eau chaude","Chauffage","Distribution"], advantages:["Multicouche","Haute pression","Flexibilité","Longévité"], stock:{ag1:15}, rating:4.4, reviews:67, badge:null, colorKey:"#EF4444", partner:"SOREPCO" },
  { id:"so6", name:"PARE BAIGNOIRE PIVOTANT", brand:"SOREPCO", price:150000, pricePro:120000, unit:"Pièce", cat:"Douche", sub:"Pare-baignoire", usage:["Baignoire","Salle de bain"], advantages:["Pivotant","Verre sécurit","Chrome","Anti-éclaboussures"], stock:{ag1:10}, rating:4.6, reviews:19, badge:null, colorKey:"#2563EB", partner:"SOREPCO" },
];

const AGENCES = {
  lpb: [
    { id:"ag1", name:"LPB Makèpè", city:"Douala", revenue:6120000, revenueMonth:48900000, orders:31, stockValue:142000000, margin:31.2, trend:18.7, stockRefs:1247 },
    { id:"ag2", name:"LPB Elig-Edzoa", city:"Yaoundé", revenue:3920000, revenueMonth:31500000, orders:18, stockValue:98000000, margin:26.1, trend:-3.2, stockRefs:980 },
    { id:"ag3", name:"LPB Elig-Effa", city:"Yaoundé", revenue:4850000, revenueMonth:38200000, orders:23, stockValue:125000000, margin:28.4, trend:12.3, stockRefs:1150 },
    { id:"ag4", name:"LPB Riviera CIAD", city:"Douala", revenue:5340000, revenueMonth:42100000, orders:26, stockValue:115000000, margin:29.8, trend:8.1, stockRefs:1080 },
  ],
  tropical: [
    { id:"ag1", name:"TROPICAL Bonabéri", city:"Douala", revenue:8200000, revenueMonth:65000000, orders:45, stockValue:180000000, margin:22.5, trend:5.4, stockRefs:450 },
    { id:"ag2", name:"TROPICAL Nsam", city:"Yaoundé", revenue:5800000, revenueMonth:46000000, orders:32, stockValue:130000000, margin:21.8, trend:3.1, stockRefs:380 },
  ],
  sorepco: [
    { id:"ag1", name:"SOREPCO Akwa", city:"Douala", revenue:3500000, revenueMonth:28000000, orders:22, stockValue:85000000, margin:35.2, trend:15.8, stockRefs:320 },
  ],
};

const PARTNERS = {
  all: { id:"all", name:"Tous les partenaires", color:C.koma, colorL:C.komaLight, icon:Globe, tagline:"La marketplace complète", agenceCount:7, productCount:248, desc:"Découvrez l'offre combinée de tous nos partenaires distributeurs." },
  lpb: { id:"lpb", name:"Les Pros du Bâtiment", short:"LPB", color:C.lpb, colorL:C.lpbL, icon:Shield, tagline:"Expert étanchéité, cloisons & finitions", agenceCount:4, productCount:162, desc:"Solutions techniques pour le traitement humidité, faux plafonds, cloisons sèches, peintures techniques et étanchéité. 4 agences au Cameroun.", cities:["Douala","Yaoundé"] },
  tropical: { id:"tropical", name:"TROPICAL", short:"TROPICAL", color:C.trop, colorL:C.tropL, icon:Building2, tagline:"Gros œuvre, bois & matériaux de structure", agenceCount:2, productCount:64, desc:"Matériaux de structure, agrégats, bois, charpente, couverture et fournitures chantier pour vos gros œuvres.", cities:["Douala","Yaoundé"] },
  sorepco: { id:"sorepco", name:"SOREPCO", short:"SOREPCO", color:C.sor, colorL:C.sorL, icon:Pipette, tagline:"Plomberie, sanitaire & équipements salle d'eau", agenceCount:1, productCount:42, desc:"Robinetterie, sanitaires, parois de douche, tubes et accessoires techniques pour vos installations.", cities:["Douala"] },
};

const CATEGORIES_BY_PARTNER = {
  all: [
    { id:"c1", name:"Traitement humidité", icon:Droplets, count:24, color:"#0EA5E9" },
    { id:"c2", name:"Étanchéité & imperméabilisation", icon:Shield, count:18, color:"#6366F1" },
    { id:"c3", name:"Cloisons & plafonds", icon:Layers, count:32, color:"#8B5CF6" },
    { id:"c4", name:"Gros œuvre", icon:Building2, count:28, color:"#78716C" },
    { id:"c5", name:"Peintures techniques", icon:Paintbrush, count:21, color:"#10B981" },
    { id:"c6", name:"Sanitaire & plomberie", icon:Pipette, count:16, color:"#2563EB" },
    { id:"c7", name:"Isolation", icon:Thermometer, count:14, color:"#EC4899" },
    { id:"c8", name:"Charpente & bois", icon:Blocks, count:12, color:"#92400E" },
  ],
  lpb: [
    { id:"c1", name:"Traitement humidité", icon:Droplets, count:24, color:"#0EA5E9" },
    { id:"c2", name:"Étanchéité", icon:Shield, count:18, color:"#6366F1" },
    { id:"c3", name:"Cloisons & plafonds", icon:Layers, count:32, color:"#8B5CF6" },
    { id:"c4", name:"Ossatures métalliques", icon:Wrench, count:28, color:"#64748B" },
    { id:"c5", name:"Peintures techniques", icon:Paintbrush, count:21, color:"#10B981" },
    { id:"c6", name:"Enduits & réparations", icon:PaintBucket, count:15, color:"#F59E0B" },
    { id:"c7", name:"Isolation", icon:Thermometer, count:14, color:"#EC4899" },
    { id:"c8", name:"Accessoires chantier", icon:Hammer, count:36, color:"#78716C" },
  ],
  tropical: [
    { id:"c1", name:"Gros œuvre & ciment", icon:Building2, count:14, color:"#78716C" },
    { id:"c2", name:"Agrégats", icon:Blocks, count:8, color:"#D97706" },
    { id:"c3", name:"Charpente & bois", icon:Blocks, count:12, color:"#92400E" },
    { id:"c4", name:"Couverture & tôles", icon:Layers, count:10, color:"#DC2626" },
    { id:"c5", name:"Quincaillerie", icon:Wrench, count:18, color:"#64748B" },
    { id:"c6", name:"Équipements chantier", icon:HardHat, count:8, color:"#F59E0B" },
  ],
  sorepco: [
    { id:"c1", name:"Robinetterie", icon:Pipette, count:12, color:"#2563EB" },
    { id:"c2", name:"Sanitaire", icon:Shapes, count:10, color:"#6366F1" },
    { id:"c3", name:"Parois & douche", icon:Layers, count:8, color:"#0EA5E9" },
    { id:"c4", name:"Plomberie", icon:Wrench, count:14, color:"#EF4444" },
  ],
};

const NEEDS_BY_PARTNER = {
  all: [
    { id:"n1", label:"Je traite un mur humide", icon:Droplets, p:6, partner:"LPB" },
    { id:"n2", label:"Je construis des fondations", icon:Building2, p:8, partner:"TROPICAL" },
    { id:"n3", label:"Je réalise un faux plafond", icon:Layers, p:12, partner:"LPB" },
    { id:"n4", label:"J'aménage une salle d'eau", icon:Pipette, p:10, partner:"SOREPCO" },
    { id:"n5", label:"Je fais une cloison sèche", icon:LayoutGrid, p:14, partner:"LPB" },
    { id:"n6", label:"Je couvre ma toiture", icon:Layers, p:6, partner:"TROPICAL" },
  ],
  lpb: [
    { id:"n1", label:"Je traite un mur humide", icon:Droplets, p:6 },
    { id:"n2", label:"Je réalise un faux plafond décoratif", icon:Layers, p:12 },
    { id:"n3", label:"Je fais une cloison sèche", icon:LayoutGrid, p:14 },
    { id:"n4", label:"Je traite une terrasse / piscine", icon:Shield, p:8 },
    { id:"n5", label:"Je protège un soubassement", icon:Building2, p:7 },
    { id:"n6", label:"Je rénove une façade", icon:Paintbrush, p:11 },
    { id:"n7", label:"Je prépare une salle d'eau", icon:Droplets, p:10 },
    { id:"n8", label:"Chantier neuf en zone humide", icon:Building2, p:15 },
  ],
  tropical: [
    { id:"n1", label:"Je coule des fondations", icon:Building2, p:8 },
    { id:"n2", label:"Je monte les murs", icon:Blocks, p:6 },
    { id:"n3", label:"Je fais la charpente", icon:Blocks, p:10 },
    { id:"n4", label:"Je couvre la toiture", icon:Layers, p:6 },
  ],
  sorepco: [
    { id:"n1", label:"J'installe la salle de bain", icon:Pipette, p:10 },
    { id:"n2", label:"Je raccorde la plomberie", icon:Wrench, p:8 },
    { id:"n3", label:"Je choisis mes sanitaires", icon:Shapes, p:6 },
  ],
};

// ═══════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════
const fmt = (n) => new Intl.NumberFormat('fr-FR').format(n);
const fmtK = (n) => n >= 1e6 ? (n/1e6).toFixed(1)+'M' : n >= 1e3 ? Math.round(n/1e3)+'K' : n;
const fmtCFA = (n) => fmt(n) + ' FCFA';

function getProducts(partner) {
  if (partner === 'lpb') return LPB_PRODUCTS;
  if (partner === 'tropical') return TROPICAL_PRODUCTS;
  if (partner === 'sorepco') return SOREPCO_PRODUCTS;
  return [...LPB_PRODUCTS.slice(0,8), ...TROPICAL_PRODUCTS.slice(0,4), ...SOREPCO_PRODUCTS.slice(0,3)];
}

// ═══════════════════════════════════════════════
// MICRO-COMPONENTS
// ═══════════════════════════════════════════════
function Badge({children, bg, color, size="sm"}) {
  return <span style={{display:"inline-flex",alignItems:"center",padding:size==="sm"?"2px 8px":"4px 12px",borderRadius:100,fontSize:size==="sm"?10:12,fontWeight:600,background:bg||C.komaLight,color:color||C.komaDark,letterSpacing:"0.02em",whiteSpace:"nowrap",lineHeight:1.4}}>{children}</span>;
}

function KPI({icon:Icon, value, label, sub, trend, dark}) {
  return (
    <div style={{background:dark?C.dark:"#fff",borderRadius:14,padding:"16px 18px",border:dark?"none":`1px solid ${C.gB}`,display:"flex",flexDirection:"column",gap:6}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div style={{width:32,height:32,borderRadius:8,background:dark?"rgba(255,255,255,0.08)":C.komaLight,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <Icon size={16} color={dark?C.koma:C.komaDark} />
        </div>
        {trend!==undefined&&<span style={{fontSize:11,fontWeight:600,color:trend>=0?C.ok:C.danger,display:"flex",alignItems:"center",gap:2}}>{trend>=0?<ArrowUpRight size={12}/>:<ArrowDownRight size={12}/>}{Math.abs(trend)}%</span>}
      </div>
      <div style={{fontSize:22,fontWeight:700,color:dark?"#fff":C.dark,fontFamily:font,letterSpacing:"-0.02em"}}>{value}</div>
      <div style={{fontSize:12,color:dark?"rgba(255,255,255,0.5)":C.g}}>{label}</div>
      {sub&&<div style={{fontSize:10,color:dark?"rgba(255,255,255,0.3)":C.gL}}>{sub}</div>}
    </div>
  );
}

function StatusDot({status}) {
  const m = {preparation:{l:"En préparation",c:C.warn,b:C.warnL},ready:{l:"Prêt",c:C.ok,b:C.okL},delivered:{l:"Livré",c:C.komaDark,b:C.komaLight},cancelled:{l:"Annulé",c:C.danger,b:C.dangerL}};
  const s = m[status]||m.preparation;
  return <span style={{padding:"2px 10px",borderRadius:100,fontSize:10,fontWeight:600,background:s.b,color:s.c}}>{s.l}</span>;
}

function ProductVisual({product, size=140}) {
  const c = product.colorKey || C.koma;
  return (
    <div style={{width:size,height:size,borderRadius:14,background:`linear-gradient(145deg, ${c}08, ${c}18)`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden",border:`1px solid ${c}15`}}>
      <div style={{position:"absolute",top:-size*0.15,right:-size*0.15,width:size*0.5,height:size*0.5,borderRadius:"50%",background:`${c}08`}}/>
      <div style={{position:"absolute",bottom:-size*0.1,left:-size*0.1,width:size*0.4,height:size*0.4,borderRadius:"50%",background:`${c}06`}}/>
      <Package size={size*0.25} color={c} strokeWidth={1.2} style={{position:"relative",zIndex:1}}/>
      <div style={{position:"relative",zIndex:1,fontSize:Math.max(8,size*0.055),fontWeight:700,color:c,textAlign:"center",marginTop:6,padding:"0 8px",lineHeight:1.2,maxWidth:"90%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
        {product.ref||product.name.split(' ').slice(0,2).join(' ')}
      </div>
    </div>
  );
}

function PartnerPill({partner, active, onClick, compact}) {
  const p = PARTNERS[partner];
  const isActive = active === partner;
  return (
    <button onClick={onClick} style={{
      display:"flex",alignItems:"center",gap:compact?6:8,padding:compact?"6px 12px":"8px 16px",borderRadius:10,
      border:`1.5px solid ${isActive?p.color:C.gB}`,
      background:isActive?`${p.color}10`:"#fff",
      cursor:"pointer",transition:"all 0.15s",whiteSpace:"nowrap",
    }}>
      {!compact&&<p.icon size={16} color={isActive?p.color:C.gL}/>}
      <span style={{fontSize:compact?11:13,fontWeight:isActive?700:500,color:isActive?p.color:C.g}}>{p.short||p.name}</span>
      {!compact&&<span style={{fontSize:10,color:C.gL,background:C.gUL,padding:"1px 6px",borderRadius:100}}>{p.productCount}</span>}
    </button>
  );
}

// ═══════════════════════════════════════════════
// SIDE NAV
// ═══════════════════════════════════════════════
function SideNav({active, onNav}) {
  const items = [
    {id:"home",label:"Marketplace",icon:Home},
    {id:"catalogue",label:"Catalogue",icon:Grid3X3},
    {id:"product",label:"Fiche produit",icon:Package},
    {id:"cart",label:"Panier",icon:ShoppingCart},
    {id:"dashboard",label:"Dashboard LPB",icon:BarChart3},
    {id:"agence",label:"Cockpit Agence",icon:Store},
    {id:"pilotage",label:"Pilotage",icon:Activity},
    {id:"admin",label:"Admin KOMA",icon:Globe},
  ];
  return (
    <div style={{width:210,background:C.dark,minHeight:"100vh",display:"flex",flexDirection:"column",padding:"16px 0",fontFamily:font,flexShrink:0}}>
      <div style={{padding:"0 16px",marginBottom:28}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:30,height:30,borderRadius:"50%",background:C.mint,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{color:"#fff",fontWeight:800,fontSize:13}}>K</span>
          </div>
          <div>
            <div style={{color:"#fff",fontWeight:700,fontSize:14,letterSpacing:"-0.02em"}}>KOMA Supply</div>
            <div style={{color:C.koma,fontSize:9,fontWeight:500,letterSpacing:"0.05em",textTransform:"uppercase"}}>Marketplace Construction</div>
          </div>
        </div>
      </div>
      <div style={{flex:1,display:"flex",flexDirection:"column",gap:1}}>
        {items.map(it=>{
          const act = active===it.id;
          return(
            <button key={it.id} onClick={()=>onNav(it.id)} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 16px",background:act?`${C.koma}15`:"transparent",border:"none",cursor:"pointer",width:"100%",textAlign:"left",borderLeft:act?`3px solid ${C.koma}`:"3px solid transparent",transition:"all 0.12s"}}>
              <it.icon size={16} color={act?C.koma:"rgba(255,255,255,0.4)"}/>
              <span style={{fontSize:12,fontWeight:act?600:400,color:act?"#fff":"rgba(255,255,255,0.55)"}}>{it.label}</span>
            </button>
          );
        })}
      </div>
      <div style={{padding:"12px 16px",borderTop:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <div style={{width:28,height:28,borderRadius:"50%",background:C.lpb,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontWeight:700,fontSize:9}}>LPB</span></div>
          <div><div style={{color:"#fff",fontSize:11,fontWeight:600}}>LPB Network</div><div style={{color:"rgba(255,255,255,0.35)",fontSize:9}}>4 agences</div></div>
        </div>
      </div>
    </div>
  );
}

function TopBar({title,sub}) {
  return (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 28px",background:"#fff",borderBottom:`1px solid ${C.gB}`}}>
      <div>
        <h1 style={{margin:0,fontSize:18,fontWeight:700,color:C.dark,fontFamily:font,letterSpacing:"-0.02em"}}>{title}</h1>
        {sub&&<p style={{margin:"1px 0 0",fontSize:12,color:C.g}}>{sub}</p>}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{position:"relative"}}><Bell size={18} color={C.g}/><div style={{position:"absolute",top:-2,right:-2,width:7,height:7,borderRadius:"50%",background:C.danger,border:"2px solid #fff"}}/></div>
        <div style={{width:1,height:20,background:C.gB}}/>
        <div style={{width:28,height:28,borderRadius:"50%",background:`linear-gradient(135deg,${C.koma},${C.mint})`,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontWeight:700,fontSize:10}}>DG</span></div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: HOME MARKETPLACE V2
// ═══════════════════════════════════════════════
function HomeV2({onNav}) {
  const [activePartner, setActivePartner] = useState("all");
  const cats = CATEGORIES_BY_PARTNER[activePartner] || CATEGORIES_BY_PARTNER.all;
  const needs = NEEDS_BY_PARTNER[activePartner] || NEEDS_BY_PARTNER.all;
  const products = getProducts(activePartner);
  const partner = PARTNERS[activePartner];

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      {/* ── HERO ── */}
      <div style={{background:`linear-gradient(140deg, ${C.dark} 0%, ${C.dark2} 40%, ${C.komaDeep} 100%)`,padding:"44px 36px 36px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-80,right:-80,width:350,height:350,borderRadius:"50%",background:`${C.koma}08`}}/>
        <div style={{position:"absolute",bottom:-50,left:"25%",width:280,height:280,borderRadius:"50%",background:`${C.mint}05`}}/>
        <div style={{position:"absolute",top:20,right:40,display:"flex",gap:6,opacity:0.15}}>
          {[Droplets,Layers,Building2,Paintbrush,Shield].map((I,i)=><I key={i} size={28} color="#fff"/>)}
        </div>
        <div style={{position:"relative",zIndex:1,maxWidth:720}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18}}>
            <Badge bg="rgba(255,255,255,0.1)" color="#fff" size="md">Marketplace Construction Premium</Badge>
            <Badge bg={`${C.koma}25`} color={C.koma} size="md">Multi-partenaires</Badge>
          </div>
          <h1 style={{margin:0,fontSize:34,fontWeight:800,color:"#fff",fontFamily:font,letterSpacing:"-0.03em",lineHeight:1.12}}>
            L'approvisionnement chantier<br/>
            <span style={{background:`linear-gradient(90deg, ${C.koma}, ${C.mint})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>orchestré par KOMA</span>
          </h1>
          <p style={{margin:"14px 0 0",fontSize:15,color:"rgba(255,255,255,0.6)",lineHeight:1.6,maxWidth:520}}>
            Matériaux, solutions techniques et équipements de construction. {PARTNERS.all.productCount}+ produits, {PARTNERS.all.agenceCount} agences, 3 partenaires distributeurs. Prix pro, livraison chantier, retrait agence.
          </p>
          <div style={{display:"flex",gap:10,marginTop:24}}>
            <button onClick={()=>onNav("catalogue")} style={{padding:"11px 24px",borderRadius:10,border:"none",cursor:"pointer",background:C.koma,color:"#fff",fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:6}}>Explorer le catalogue <ChevronRight size={15}/></button>
            <button style={{padding:"11px 24px",borderRadius:10,border:"1px solid rgba(255,255,255,0.15)",background:"rgba(255,255,255,0.04)",color:"#fff",fontSize:13,fontWeight:500,cursor:"pointer",display:"flex",alignItems:"center",gap:6}}><Zap size={15}/>Réappro rapide</button>
          </div>
        </div>
        {/* Search */}
        <div style={{position:"relative",zIndex:2,marginTop:28,maxWidth:580,background:"rgba(255,255,255,0.08)",borderRadius:12,padding:3,backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,0.1)"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,padding:"7px 14px"}}>
            <Search size={18} color="rgba(255,255,255,0.4)"/>
            <input placeholder="Rechercher produit, marque, solution technique..." style={{flex:1,background:"transparent",border:"none",outline:"none",color:"#fff",fontSize:13,fontFamily:font}}/>
            <button style={{padding:"7px 18px",borderRadius:8,border:"none",background:C.koma,color:"#fff",fontSize:12,fontWeight:600,cursor:"pointer"}}>Rechercher</button>
          </div>
        </div>
      </div>

      {/* ── PARTNER SELECTOR ── */}
      <div style={{padding:"16px 36px",background:"#fff",borderBottom:`1px solid ${C.gB}`,display:"flex",alignItems:"center",gap:10,overflowX:"auto"}}>
        <span style={{fontSize:11,color:C.gL,fontWeight:500,whiteSpace:"nowrap",marginRight:4}}>Partenaires</span>
        {Object.keys(PARTNERS).map(k=>(
          <PartnerPill key={k} partner={k} active={activePartner} onClick={()=>setActivePartner(k)} compact={false}/>
        ))}
      </div>

      {/* ── PARTNER STOREFRONT BANNER ── */}
      {activePartner !== "all" && (
        <div style={{margin:"20px 36px 0",background:`linear-gradient(135deg, ${partner.color}08, ${partner.color}15)`,border:`1px solid ${partner.color}20`,borderRadius:16,padding:"20px 28px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:16}}>
            <div style={{width:48,height:48,borderRadius:12,background:`${partner.color}15`,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <partner.icon size={24} color={partner.color}/>
            </div>
            <div>
              <div style={{fontSize:18,fontWeight:700,color:C.dark,fontFamily:font}}>{partner.name}</div>
              <div style={{fontSize:13,color:partner.color,fontWeight:500}}>{partner.tagline}</div>
              <div style={{fontSize:12,color:C.g,marginTop:2}}>{partner.desc}</div>
            </div>
          </div>
          <div style={{display:"flex",gap:16,alignItems:"center"}}>
            <div style={{textAlign:"center"}}><div style={{fontSize:20,fontWeight:700,color:C.dark}}>{partner.productCount}</div><div style={{fontSize:10,color:C.gL}}>produits</div></div>
            <div style={{width:1,height:30,background:C.gB}}/>
            <div style={{textAlign:"center"}}><div style={{fontSize:20,fontWeight:700,color:C.dark}}>{partner.agenceCount}</div><div style={{fontSize:10,color:C.gL}}>agences</div></div>
          </div>
        </div>
      )}

      <div style={{padding:"24px 36px"}}>
        {/* ── CATEGORIES ── */}
        <div style={{marginBottom:32}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <h2 style={{margin:0,fontSize:16,fontWeight:700,color:C.dark,fontFamily:font}}>
              {activePartner==="all"?"Catégories métier":"Univers "+partner.name}
            </h2>
            <button style={{background:"none",border:"none",color:C.koma,fontSize:12,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>Tout voir<ChevronRight size={13}/></button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(185px, 1fr))",gap:10}}>
            {cats.map(cat=>(
              <button key={cat.id} onClick={()=>onNav("catalogue")} style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,cursor:"pointer",textAlign:"left",transition:"all 0.12s"}}>
                <div style={{width:36,height:36,borderRadius:9,background:`${cat.color}10`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  <cat.icon size={17} color={cat.color}/>
                </div>
                <div><div style={{fontSize:12,fontWeight:600,color:C.dark,lineHeight:1.3}}>{cat.name}</div><div style={{fontSize:10,color:C.gL}}>{cat.count} produits</div></div>
              </button>
            ))}
          </div>
        </div>

        {/* ── NEEDS ── */}
        <div style={{marginBottom:32}}>
          <h2 style={{margin:"0 0 14px",fontSize:16,fontWeight:700,color:C.dark,fontFamily:font}}>Quel est votre besoin chantier ?</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))",gap:8}}>
            {needs.map(n=>(
              <button key={n.id} style={{display:"flex",alignItems:"center",gap:10,padding:"11px 14px",background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,cursor:"pointer",textAlign:"left"}}>
                <n.icon size={16} color={activePartner!=="all"?partner.color:C.koma}/>
                <div><div style={{fontSize:12,fontWeight:500,color:C.dark}}>{n.label}</div><div style={{fontSize:10,color:C.gL}}>{n.p} produits{n.partner?` • ${n.partner}`:""}</div></div>
              </button>
            ))}
          </div>
        </div>

        {/* ── PRODUCTS ── */}
        <div style={{marginBottom:32}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <h2 style={{margin:0,fontSize:16,fontWeight:700,color:C.dark,fontFamily:font}}>
              {activePartner==="all"?"Produits à la une — Tous partenaires":`Produits à la une — ${partner.name}`}
            </h2>
            <button onClick={()=>onNav("catalogue")} style={{background:"none",border:"none",color:C.koma,fontSize:12,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>Voir tout<ChevronRight size={13}/></button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(215px, 1fr))",gap:14}}>
            {products.slice(0,8).map(p=>(
              <div key={p.id} onClick={()=>onNav("product")} style={{background:"#fff",borderRadius:14,overflow:"hidden",border:`1px solid ${C.gB}`,cursor:"pointer",transition:"all 0.15s"}}>
                <div style={{padding:16,display:"flex",justifyContent:"center",background:C.bg,position:"relative"}}>
                  <ProductVisual product={p} size={100}/>
                  {p.badge&&<div style={{position:"absolute",top:8,left:8}}><Badge bg={p.badge==="Pro"?C.lpbL:p.badge==="Premium"?"#1D1D1B":C.komaLight} color={p.badge==="Pro"?C.lpb:p.badge==="Premium"?"#FFD700":C.komaDark} size="sm">{p.badge}</Badge></div>}
                  {(p.partner) && <div style={{position:"absolute",top:8,right:8}}><Badge bg={p.partner==="TROPICAL"?C.tropL:C.sorL} color={p.partner==="TROPICAL"?C.trop:C.sor} size="sm">{p.partner}</Badge></div>}
                </div>
                <div style={{padding:"12px 14px"}}>
                  <div style={{fontSize:10,color:C.gL,marginBottom:2}}>{p.cat}{p.brand?` • ${p.brand}`:""}</div>
                  <div style={{fontSize:13,fontWeight:700,color:C.dark,marginBottom:2,lineHeight:1.3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</div>
                  <div style={{fontSize:10,color:C.gL,marginBottom:8}}>{p.unit}</div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
                    <div>
                      <div style={{fontSize:15,fontWeight:700,color:C.dark}}>{fmt(p.price)} <span style={{fontSize:10,fontWeight:400,color:C.gL}}>FCFA</span></div>
                      {p.pricePro&&<div style={{fontSize:11,color:C.ok,fontWeight:600}}>Pro: {fmt(p.pricePro)}</div>}
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:2}}>
                      <Star size={10} fill="#F59E0B" color="#F59E0B"/><span style={{fontSize:10,fontWeight:600,color:C.dark}}>{p.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── LOGISTICS STRIP ── */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:12,marginBottom:32}}>
          {[
            {icon:Truck,title:"Livraison chantier",desc:"Livraison directement sur votre site de construction"},
            {icon:Store,title:"Retrait en agence",desc:`${PARTNERS.all.agenceCount} agences à Douala et Yaoundé`},
            {icon:BadgeCheck,title:"Prix professionnels",desc:"Tarifs négociés pour les comptes pro vérifiés"},
            {icon:Building2,title:"Rattachement projet",desc:"Commandez pour un chantier KOMA en 1 clic"},
          ].map((item,i)=>(
            <div key={i} style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"16px 18px",display:"flex",gap:12,alignItems:"flex-start"}}>
              <div style={{width:36,height:36,borderRadius:9,background:C.komaLight,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <item.icon size={17} color={C.komaDark}/>
              </div>
              <div><div style={{fontSize:13,fontWeight:600,color:C.dark}}>{item.title}</div><div style={{fontSize:11,color:C.g,lineHeight:1.4,marginTop:2}}>{item.desc}</div></div>
            </div>
          ))}
        </div>

        {/* ── PARTNER DIVERSITY BANNER ── */}
        {activePartner==="all" && (
          <div style={{background:`linear-gradient(135deg, ${C.dark} 0%, ${C.dark3} 100%)`,borderRadius:18,padding:"28px 32px",display:"flex",justifyContent:"space-between",alignItems:"center",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",right:0,top:0,width:250,height:"100%",background:`linear-gradient(90deg, transparent, ${C.koma}06)`}}/>
            <div style={{position:"relative",zIndex:1}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                {[C.lpb,C.trop,C.sor].map((c,i)=>(
                  <div key={i} style={{width:32,height:32,borderRadius:8,background:`${c}20`,display:"flex",alignItems:"center",justifyContent:"center",border:`1px solid ${c}30`}}>
                    <span style={{fontSize:9,fontWeight:700,color:c}}>{["LPB","TRP","SRP"][i]}</span>
                  </div>
                ))}
                <span style={{color:"rgba(255,255,255,0.3)",fontSize:14,marginLeft:4}}>+</span>
              </div>
              <h3 style={{margin:"0 0 6px",fontSize:18,fontWeight:700,color:"#fff",fontFamily:font}}>3 partenaires, 1 marketplace</h3>
              <p style={{margin:0,fontSize:12,color:"rgba(255,255,255,0.5)",maxWidth:420}}>LPB pour l'étanchéité et les finitions, TROPICAL pour le gros œuvre, SOREPCO pour le sanitaire. Tout votre chantier, au même endroit.</p>
            </div>
            <button style={{padding:"10px 20px",borderRadius:10,border:`1px solid ${C.koma}40`,background:`${C.koma}10`,color:C.koma,fontSize:12,fontWeight:600,cursor:"pointer",position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:6}}>Comparer les offres <ArrowRight size={14}/></button>
          </div>
        )}

        {/* ── LPB CO-BRAND BANNER ── */}
        {activePartner==="lpb" && (
          <div style={{background:`linear-gradient(135deg, ${C.lpb}08, ${C.lpb}15)`,borderRadius:18,padding:"24px 28px",border:`1px solid ${C.lpb}20`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                <div style={{width:36,height:36,borderRadius:8,background:C.lpb,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontWeight:800,fontSize:11}}>LPB</span></div>
                <span style={{fontSize:11,color:C.gL}}>×</span>
                <div style={{width:28,height:28,borderRadius:"50%",background:C.mint,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontWeight:800,fontSize:10}}>K</span></div>
              </div>
              <h3 style={{margin:"0 0 6px",fontSize:17,fontWeight:700,color:C.dark,fontFamily:font}}>LPB — Partenaire stratégique KOMA</h3>
              <p style={{margin:0,fontSize:12,color:C.g,maxWidth:440}}>Solutions complètes pour l'étanchéité, le traitement humidité, les faux plafonds, les cloisons sèches et la rénovation. 4 agences à Douala & Yaoundé.</p>
            </div>
            <div style={{display:"flex",gap:8}}>
              {AGENCES.lpb.map(ag=>(
                <div key={ag.id} style={{background:"#fff",borderRadius:8,padding:"8px 12px",textAlign:"center",border:`1px solid ${C.gB}`}}>
                  <div style={{fontSize:11,fontWeight:600,color:C.dark}}>{ag.name.replace("LPB ","")}</div>
                  <div style={{fontSize:9,color:C.gL}}>{ag.city}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: CATALOGUE V2
// ═══════════════════════════════════════════════
function CatalogueV2({onNav}) {
  const [partner, setPartner] = useState("all");
  const [view, setView] = useState("grid");
  const products = getProducts(partner);
  const cats = CATEGORIES_BY_PARTNER[partner]||CATEGORIES_BY_PARTNER.all;
  const [selCat, setSelCat] = useState(null);

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Catalogue" sub={`${products.length} produits — ${PARTNERS[partner].name}`}/>
      {/* Partner strip */}
      <div style={{padding:"10px 28px",background:"#fff",borderBottom:`1px solid ${C.gB}`,display:"flex",gap:6,alignItems:"center"}}>
        {Object.keys(PARTNERS).map(k=><PartnerPill key={k} partner={k} active={partner} onClick={()=>setPartner(k)} compact/>)}
      </div>
      <div style={{display:"flex"}}>
        {/* Sidebar */}
        <div style={{width:240,background:"#fff",borderRight:`1px solid ${C.gB}`,padding:"20px 16px",flexShrink:0,overflowY:"auto",maxHeight:"calc(100vh - 110px)"}}>
          <div style={{fontSize:11,fontWeight:600,color:C.g,marginBottom:8,textTransform:"uppercase",letterSpacing:"0.05em"}}>Catégories</div>
          {cats.map(cat=>(
            <button key={cat.id} onClick={()=>setSelCat(cat.id===selCat?null:cat.id)} style={{display:"flex",alignItems:"center",gap:7,padding:"7px 8px",width:"100%",background:selCat===cat.id?C.komaLight:"transparent",borderRadius:7,border:"none",cursor:"pointer",textAlign:"left",marginBottom:1}}>
              <cat.icon size={13} color={selCat===cat.id?C.koma:C.gL}/>
              <span style={{fontSize:11,color:selCat===cat.id?C.komaDark:C.dark,fontWeight:selCat===cat.id?600:400,flex:1}}>{cat.name}</span>
              <span style={{fontSize:9,color:C.gL}}>{cat.count}</span>
            </button>
          ))}
          <div style={{marginTop:16,fontSize:11,fontWeight:600,color:C.g,marginBottom:8,textTransform:"uppercase",letterSpacing:"0.05em"}}>Prix</div>
          <label style={{display:"flex",alignItems:"center",gap:6,fontSize:11,color:C.dark,padding:"4px 0",cursor:"pointer"}}><input type="checkbox" style={{accentColor:C.koma}}/>Afficher prix pro</label>
          <label style={{display:"flex",alignItems:"center",gap:6,fontSize:11,color:C.dark,padding:"4px 0",cursor:"pointer"}}><input type="checkbox"/>Produits réservés pro</label>
          {partner==="lpb"&&<>
            <div style={{marginTop:16,fontSize:11,fontWeight:600,color:C.g,marginBottom:8,textTransform:"uppercase",letterSpacing:"0.05em"}}>Agences</div>
            {AGENCES.lpb.map(ag=>(
              <label key={ag.id} style={{display:"flex",alignItems:"center",gap:6,fontSize:11,color:C.dark,padding:"3px 0",cursor:"pointer"}}><input type="checkbox" defaultChecked style={{accentColor:C.koma}}/>{ag.name}</label>
            ))}
          </>}
        </div>
        {/* Grid */}
        <div style={{flex:1,padding:"20px 24px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <span style={{fontSize:12,color:C.g}}>{products.length} résultats</span>
            <div style={{display:"flex",gap:4}}>
              <button onClick={()=>setView("grid")} style={{padding:6,borderRadius:6,border:`1px solid ${view==="grid"?C.koma:C.gB}`,background:view==="grid"?C.komaLight:"#fff",cursor:"pointer"}}><Grid3X3 size={14} color={view==="grid"?C.koma:C.gL}/></button>
              <button onClick={()=>setView("list")} style={{padding:6,borderRadius:6,border:`1px solid ${view==="list"?C.koma:C.gB}`,background:view==="list"?C.komaLight:"#fff",cursor:"pointer"}}><List size={14} color={view==="list"?C.koma:C.gL}/></button>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:view==="grid"?"repeat(auto-fill, minmax(200px, 1fr))":"1fr",gap:12}}>
            {products.map(p=>(
              <div key={p.id} onClick={()=>onNav("product")} style={{background:"#fff",borderRadius:12,overflow:"hidden",border:`1px solid ${C.gB}`,cursor:"pointer",display:view==="list"?"flex":"block"}}>
                <div style={{padding:14,display:"flex",justifyContent:"center",background:C.bg,width:view==="list"?110:"auto",position:"relative"}}>
                  <ProductVisual product={p} size={view==="list"?70:90}/>
                  {p.proOnly&&<div style={{position:"absolute",top:6,left:6}}><Badge bg={C.lpbL} color={C.lpb} size="sm">Pro</Badge></div>}
                </div>
                <div style={{padding:"10px 12px",flex:1}}>
                  <div style={{fontSize:9,color:C.gL,marginBottom:1}}>{p.cat}{p.brand?` • ${p.brand}`:""}</div>
                  <div style={{fontSize:12,fontWeight:700,color:C.dark,marginBottom:1,lineHeight:1.3}}>{p.name}</div>
                  <div style={{fontSize:10,color:C.gL,marginBottom:6}}>{p.unit}</div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div style={{fontSize:14,fontWeight:700,color:C.dark}}>{fmt(p.price)} <span style={{fontSize:9,color:C.gL}}>F</span></div>
                    <div style={{display:"flex",alignItems:"center",gap:2}}><Star size={10} fill="#F59E0B" color="#F59E0B"/><span style={{fontSize:10,fontWeight:600}}>{p.rating}</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PAGE: FICHE PRODUIT V2 (DENSIFIÉE)
// ═══════════════════════════════════════════════
function ProductV2({onNav}) {
  const [qty, setQty] = useState(1);
  const [mode, setMode] = useState("livraison");
  const [tab, setTab] = useState("usage");
  const p = LPB_PRODUCTS[0]; // HYDROL 5L
  const comps = [LPB_PRODUCTS[4], LPB_PRODUCTS[19], LPB_PRODUCTS[27]]; // HYDROGRUND, STOP GOTERAS, ANTI CONDENSATION
  const alts = [LPB_PRODUCTS[1], LPB_PRODUCTS[2]]; // HYDROL 10L, HYDROL NF1

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Fiche produit" sub={`${p.ref} — ${p.cat}`}/>
      <div style={{padding:"24px 36px"}}>
        <div style={{display:"flex",gap:32}}>
          {/* Left */}
          <div style={{width:360,flexShrink:0}}>
            <div style={{background:"#fff",borderRadius:18,padding:32,display:"flex",justifyContent:"center",border:`1px solid ${C.gB}`,marginBottom:12}}>
              <ProductVisual product={p} size={240}/>
            </div>
            <div style={{display:"flex",gap:6}}>
              {[1,2,3,4].map(i=>(
                <div key={i} style={{flex:1,height:60,borderRadius:8,background:"#fff",border:`1px solid ${i===1?C.koma:C.gB}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                  <Package size={20} color={i===1?C.koma:C.gL} strokeWidth={1.2}/>
                </div>
              ))}
            </div>
            {/* Documents techniques */}
            <div style={{marginTop:16,background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 16px"}}>
              <h4 style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:C.dark}}>Documents techniques</h4>
              {(p.techDocs||["Fiche technique","Fiche sécurité"]).map((d,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",fontSize:12,color:C.koma,fontWeight:500,cursor:"pointer"}}>
                  <FileText size={13}/>{d}<ExternalLink size={10} style={{marginLeft:"auto"}}/>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div style={{flex:1}}>
            <div style={{display:"flex",gap:6,marginBottom:10}}>
              {p.badge&&<Badge bg={p.badge==="Pro"?C.lpbL:C.komaLight} color={p.badge==="Pro"?C.lpb:C.komaDark}>{p.badge}</Badge>}
              <Badge bg={C.lpbL} color={C.lpb}>Chez LPB</Badge>
              <Badge bg={C.gUL} color={C.g}>{p.brand}</Badge>
            </div>
            <h1 style={{margin:"0 0 3px",fontSize:24,fontWeight:800,color:C.dark,fontFamily:font,letterSpacing:"-0.02em"}}>{p.name}</h1>
            <p style={{margin:"0 0 3px",fontSize:13,color:C.g}}>{p.cat} • {p.sub} • {p.unit}</p>
            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:16}}>
              <div style={{display:"flex",gap:1}}>{[1,2,3,4,5].map(i=><Star key={i} size={13} fill={i<=Math.floor(p.rating)?"#F59E0B":"#E5E7EB"} color={i<=Math.floor(p.rating)?"#F59E0B":"#E5E7EB"}/>)}</div>
              <span style={{fontSize:12,fontWeight:600,color:C.dark}}>{p.rating}</span>
              <span style={{fontSize:11,color:C.gL}}>({p.reviews} avis)</span>
            </div>

            {/* Pricing */}
            <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"18px 20px",marginBottom:16}}>
              <div style={{display:"flex",gap:28,alignItems:"flex-end",marginBottom:14}}>
                <div>
                  <div style={{fontSize:10,color:C.gL,fontWeight:500,textTransform:"uppercase",marginBottom:3}}>Prix public</div>
                  <div style={{fontSize:26,fontWeight:800,color:C.dark}}>{fmt(p.price)} <span style={{fontSize:12,fontWeight:400}}>FCFA</span></div>
                </div>
                <div>
                  <div style={{fontSize:10,color:C.ok,fontWeight:600,textTransform:"uppercase",marginBottom:3}}>Prix professionnel</div>
                  <div style={{fontSize:20,fontWeight:700,color:C.ok}}>{fmt(p.pricePro)} <span style={{fontSize:11,fontWeight:400}}>FCFA</span></div>
                  <div style={{fontSize:10,color:C.ok}}>-{Math.round((1-p.pricePro/p.price)*100)}% pour les pros</div>
                </div>
              </div>
              <div style={{display:"flex",gap:10,marginBottom:14}}>
                <div style={{display:"flex",alignItems:"center",border:`1px solid ${C.gB}`,borderRadius:8,overflow:"hidden"}}>
                  <button onClick={()=>setQty(Math.max(1,qty-1))} style={{padding:"8px 12px",border:"none",background:"#fff",cursor:"pointer"}}><Minus size={14} color={C.g}/></button>
                  <span style={{padding:"8px 16px",fontWeight:700,fontSize:14,borderLeft:`1px solid ${C.gB}`,borderRight:`1px solid ${C.gB}`}}>{qty}</span>
                  <button onClick={()=>setQty(qty+1)} style={{padding:"8px 12px",border:"none",background:"#fff",cursor:"pointer"}}><Plus size={14} color={C.g}/></button>
                </div>
                <button style={{flex:1,padding:10,borderRadius:8,border:"none",background:C.koma,color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}><ShoppingCart size={16}/>Ajouter au panier</button>
                <button style={{padding:"10px 14px",borderRadius:8,border:`1px solid ${C.gB}`,background:"#fff",cursor:"pointer"}}><Heart size={16} color={C.gL}/></button>
              </div>
              <div style={{display:"flex",gap:8}}>
                {[{id:"livraison",icon:Truck,title:"Livraison chantier",sub:"48-72h"},{id:"retrait",icon:Store,title:"Retrait agence",sub:"Dispo sous 2h"}].map(m=>(
                  <button key={m.id} onClick={()=>setMode(m.id)} style={{flex:1,padding:"10px 14px",borderRadius:8,cursor:"pointer",border:`1.5px solid ${mode===m.id?C.koma:C.gB}`,background:mode===m.id?C.komaLight:"#fff",display:"flex",alignItems:"center",gap:8}}>
                    <m.icon size={16} color={mode===m.id?C.koma:C.gL}/>
                    <div style={{textAlign:"left"}}><div style={{fontSize:12,fontWeight:600,color:mode===m.id?C.komaDark:C.dark}}>{m.title}</div><div style={{fontSize:10,color:C.gL}}>{m.sub}</div></div>
                  </button>
                ))}
              </div>
            </div>

            {/* Stock par agence */}
            <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:"14px 18px",marginBottom:16}}>
              <h3 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:C.dark,display:"flex",alignItems:"center",gap:5}}><MapPin size={13} color={C.koma}/>Disponibilité par agence</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
                {AGENCES.lpb.map(ag=>{
                  const st = p.stock[ag.id]||0;
                  const low = st<15;
                  return(
                    <div key={ag.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 10px",borderRadius:7,background:low?C.warnL:C.gUL}}>
                      <span style={{fontSize:11,fontWeight:500,color:C.dark}}>{ag.name}</span>
                      <span style={{fontSize:11,fontWeight:700,color:low?C.warn:C.ok}}>{st} en stock</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tabs: Usage / Technique / FAQ */}
            <div style={{display:"flex",gap:2,marginBottom:14}}>
              {[{id:"usage",l:"Usages & avantages"},{id:"tech",l:"Données techniques"},{id:"faq",l:"FAQ"}].map(t=>(
                <button key={t.id} onClick={()=>setTab(t.id)} style={{padding:"8px 14px",borderRadius:"8px 8px 0 0",border:`1px solid ${tab===t.id?C.gB:"transparent"}`,borderBottom:tab===t.id?"1px solid #fff":"none",background:tab===t.id?"#fff":"transparent",fontSize:12,fontWeight:tab===t.id?600:400,color:tab===t.id?C.dark:C.g,cursor:"pointer"}}>{t.l}</button>
              ))}
            </div>
            <div style={{background:"#fff",borderRadius:"0 12px 12px 12px",border:`1px solid ${C.gB}`,padding:"16px 18px"}}>
              {tab==="usage"&&(
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                  <div><h4 style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:C.dark}}>Usages recommandés</h4>
                    {p.usage.map((u,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:6,padding:"4px 0",fontSize:12,color:C.g}}><CheckCircle size={13} color={C.mint}/>{u}</div>)}
                  </div>
                  <div><h4 style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:C.dark}}>Avantages clés</h4>
                    {p.advantages.map((a,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:6,padding:"4px 0",fontSize:12,color:C.g}}><Zap size={13} color={C.koma}/>{a}</div>)}
                  </div>
                </div>
              )}
              {tab==="tech"&&(
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  {[
                    ["Rendement",p.rendement||"—"],["Séchage",p.sechage||"—"],
                    ["Supports",(p.supports||[]).join(", ")||"—"],["Conditionnement",p.unit],
                    ["Marque",p.brand],["Référence",p.ref],
                  ].map(([k,v],i)=>(
                    <div key={i} style={{padding:"8px 10px",borderRadius:6,background:C.gUL}}>
                      <div style={{fontSize:10,color:C.gL,fontWeight:500}}>{k}</div>
                      <div style={{fontSize:12,fontWeight:600,color:C.dark}}>{v}</div>
                    </div>
                  ))}
                </div>
              )}
              {tab==="faq"&&(
                <div>
                  {[
                    ["Combien de couches appliquer ?","Appliquer 2 couches croisées pour une protection optimale. Laisser sécher entre les couches."],
                    ["Quels outils utiliser ?","Rouleau laqueur, brosse ou pulvérisateur basse pression."],
                    ["Compatible avec HYDROGRUND ?","Oui, HYDROGRUND peut servir de primaire avant application d'HYDROL sur supports très poreux."],
                  ].map(([q,a],i)=>(
                    <div key={i} style={{padding:"10px 0",borderBottom:`1px solid ${C.gUL}`}}>
                      <div style={{fontSize:12,fontWeight:600,color:C.dark,marginBottom:4}}>{q}</div>
                      <div style={{fontSize:12,color:C.g,lineHeight:1.5}}>{a}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Complementary & alternatives */}
            <div style={{marginTop:20}}>
              <h3 style={{margin:"0 0 10px",fontSize:14,fontWeight:700,color:C.dark,fontFamily:font}}>Souvent commandé avec</h3>
              <div style={{display:"flex",gap:10}}>
                {comps.map(cp=>(
                  <div key={cp.id} style={{background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,padding:10,display:"flex",gap:10,alignItems:"center",flex:1,cursor:"pointer"}}>
                    <ProductVisual product={cp} size={56}/>
                    <div><div style={{fontSize:12,fontWeight:600,color:C.dark}}>{cp.ref}</div><div style={{fontSize:10,color:C.gL}}>{cp.unit}</div><div style={{fontSize:12,fontWeight:700,color:C.dark,marginTop:2}}>{fmt(cp.price)} F</div></div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{marginTop:14}}>
              <h3 style={{margin:"0 0 10px",fontSize:14,fontWeight:700,color:C.dark,fontFamily:font}}>Alternatives</h3>
              <div style={{display:"flex",gap:10}}>
                {alts.map(a=>(
                  <div key={a.id} style={{background:"#fff",borderRadius:10,border:`1px solid ${C.gB}`,padding:10,display:"flex",gap:10,alignItems:"center",flex:1,cursor:"pointer"}}>
                    <ProductVisual product={a} size={50}/>
                    <div><div style={{fontSize:12,fontWeight:600,color:C.dark}}>{a.name}</div><div style={{fontSize:12,fontWeight:700,color:C.dark,marginTop:2}}>{fmt(a.price)} F</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// DASHBOARD DIRECTION LPB V2
// ═══════════════════════════════════════════════
function DashboardV2({onNav}) {
  const ags = AGENCES.lpb;
  const totDay = ags.reduce((s,a)=>s+a.revenue,0);
  const totMonth = ags.reduce((s,a)=>s+a.revenueMonth,0);
  const totOrders = ags.reduce((s,a)=>s+a.orders,0);
  const avgM = (ags.reduce((s,a)=>s+a.margin,0)/ags.length).toFixed(1);
  const totStock = ags.reduce((s,a)=>s+a.stockValue,0);

  const alerts = [
    {msg:"BANDE D'ETANCHEITE RLX 150MM — Stock 0 à Makèpè",sev:"high"},
    {msg:"DELTAFIX BIDON 5L — 3 unités à Elig-Edzoa",sev:"high"},
    {msg:"BANDE A JOINT GRILLAGEE 150ML — Rupture réseau",sev:"high"},
    {msg:"LOTUSAN SEAU 15L — Sous seuil à Elig-Effa (4 u.)",sev:"medium"},
    {msg:"12 produits sans mouvement 30j+ à Elig-Edzoa",sev:"low"},
  ];

  const weekData = [{l:"Lu",v:4.2},{l:"Ma",v:3.8},{l:"Me",v:5.1},{l:"Je",v:4.6},{l:"Ve",v:6.3},{l:"Sa",v:7.2},{l:"Di",v:1.8}];
  const maxW = Math.max(...weekData.map(d=>d.v));

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Dashboard Réseau LPB" sub="Vue consolidée — 4 agences • Avril 2026"/>
      <div style={{padding:"20px 28px"}}>
        {/* LPB Header */}
        <div style={{background:`linear-gradient(135deg, ${C.lpb}, ${C.lpbD})`,borderRadius:14,padding:"16px 24px",marginBottom:20,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <div style={{width:42,height:42,borderRadius:10,background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{color:"#fff",fontWeight:800,fontSize:14}}>LPB</span></div>
            <div><div style={{color:"#fff",fontWeight:700,fontSize:16,fontFamily:font}}>Les Pros du Bâtiment</div><div style={{color:"rgba(255,255,255,0.7)",fontSize:11}}>Réseau partenaire KOMA • 4 agences • 162 références actives</div></div>
          </div>
          <div style={{display:"flex",gap:6}}>
            <button style={{padding:"7px 14px",borderRadius:7,border:"1px solid rgba(255,255,255,0.3)",background:"rgba(255,255,255,0.1)",color:"#fff",fontSize:11,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:4}}><Download size={12}/>Export</button>
            <button style={{padding:"7px 14px",borderRadius:7,border:"none",background:"#fff",color:C.lpb,fontSize:11,fontWeight:600,cursor:"pointer"}}>Arrêt journalier</button>
          </div>
        </div>

        {/* KPIs */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(5, 1fr)",gap:12,marginBottom:20}}>
          <KPI icon={DollarSign} value={fmtK(totDay)} label="CA du jour" sub="Réseau consolidé" trend={14.2} dark/>
          <KPI icon={TrendingUp} value={fmtK(totMonth)} label="CA mensuel" sub="Avril 2026" trend={8.7}/>
          <KPI icon={ShoppingBag} value={totOrders} label="Commandes/jour" trend={22}/>
          <KPI icon={PieChart} value={avgM+"%"} label="Marge moyenne" trend={1.3}/>
          <KPI icon={Warehouse} value={fmtK(totStock)} label="Valeur stock" sub="Réseau"/>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"5fr 3fr",gap:16,marginBottom:20}}>
          {/* Agences performance */}
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"18px 20px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <h3 style={{margin:0,fontSize:14,fontWeight:700,color:C.dark}}>Performance agences</h3>
              <select style={{padding:"4px 10px",borderRadius:6,border:`1px solid ${C.gB}`,fontSize:11,color:C.g}}><option>Ce mois</option><option>Semaine</option></select>
            </div>
            {ags.sort((a,b)=>b.revenueMonth-a.revenueMonth).map((ag,i)=>{
              const pct = (ag.revenueMonth / Math.max(...ags.map(a=>a.revenueMonth)))*100;
              return(
                <div key={ag.id} onClick={()=>onNav("agence")} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:i<ags.length-1?`1px solid ${C.gUL}`:"none",cursor:"pointer"}}>
                  <div style={{width:24,height:24,borderRadius:6,background:i===0?`${C.lpb}12`:C.gUL,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontSize:10,fontWeight:700,color:i===0?C.lpb:C.g}}>#{i+1}</span></div>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                      <span style={{fontSize:12,fontWeight:600,color:C.dark}}>{ag.name}</span>
                      <span style={{fontSize:12,fontWeight:700,color:C.dark}}>{fmtK(ag.revenueMonth)} FCFA</span>
                    </div>
                    <div style={{width:"100%",height:5,borderRadius:3,background:C.gUL}}><div style={{width:`${pct}%`,height:"100%",borderRadius:3,background:`linear-gradient(90deg, ${C.lpb}, ${C.koma})`}}/></div>
                    <div style={{display:"flex",gap:12,marginTop:4}}>
                      <span style={{fontSize:10,color:C.gL}}>Marge: <b style={{color:C.dark}}>{ag.margin}%</b></span>
                      <span style={{fontSize:10,color:C.gL}}>Cmd: <b style={{color:C.dark}}>{ag.orders}</b></span>
                      <span style={{fontSize:10,color:C.gL}}>Stock: <b style={{color:C.dark}}>{ag.stockRefs} réf.</b></span>
                      <span style={{fontSize:10,fontWeight:600,color:ag.trend>0?C.ok:C.danger}}>{ag.trend>0?"+":""}{ag.trend}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Alerts + week trend */}
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 18px",flex:1}}>
              <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dark,display:"flex",alignItems:"center",gap:6}}><AlertTriangle size={14} color={C.danger}/>Alertes réseau <span style={{marginLeft:"auto",background:C.dangerL,color:C.danger,padding:"1px 7px",borderRadius:100,fontSize:10,fontWeight:700}}>{alerts.length}</span></h3>
              {alerts.map((a,i)=>(
                <div key={i} style={{padding:"8px 10px",borderRadius:7,background:a.sev==="high"?C.dangerL:a.sev==="medium"?C.warnL:C.gUL,borderLeft:`3px solid ${a.sev==="high"?C.danger:a.sev==="medium"?C.warn:C.gL}`,marginBottom:5,fontSize:11,color:C.dark,lineHeight:1.3}}>{a.msg}</div>
              ))}
            </div>
            <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 18px"}}>
              <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dark}}>Tendance CA (M FCFA)</h3>
              <div style={{display:"flex",alignItems:"flex-end",gap:4,height:100}}>
                {weekData.map((d,i)=>(
                  <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                    <div style={{width:"100%",borderRadius:3,height:Math.max(6,(d.v/maxW)*80),background:`linear-gradient(180deg, ${C.koma}, ${C.mint})`,opacity:0.6+d.v/maxW*0.4}}/>
                    <span style={{fontSize:8,color:C.gL}}>{d.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent orders */}
        <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 20px"}}>
          <h3 style={{margin:"0 0 12px",fontSize:14,fontWeight:700,color:C.dark}}>Dernières commandes</h3>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
            <thead><tr style={{borderBottom:`2px solid ${C.gUL}`}}>
              {["Réf.","Client","Agence","Art.","Montant","Mode","Statut","Date"].map(h=><th key={h} style={{textAlign:"left",padding:"8px 10px",fontSize:10,fontWeight:600,color:C.gL,textTransform:"uppercase",letterSpacing:"0.04em"}}>{h}</th>)}
            </tr></thead>
            <tbody>
              {[
                {ref:"CMD-0418",client:"Ets BATIMEX",agence:"Makèpè",items:8,total:485000,mode:"livraison",status:"preparation",date:"18/04"},
                {ref:"CMD-0417",client:"M. Tchinda Paul",agence:"Elig-Effa",items:3,total:126500,mode:"retrait",status:"ready",date:"18/04"},
                {ref:"CMD-0416",client:"MOEX Nguema",agence:"Riviera CIAD",items:12,total:892000,mode:"livraison",status:"delivered",date:"17/04"},
                {ref:"CMD-0415",client:"SCI Horizon",agence:"Makèpè",items:15,total:1250000,mode:"livraison",status:"delivered",date:"16/04"},
              ].map(o=>(
                <tr key={o.ref} style={{borderBottom:`1px solid ${C.gUL}`}}>
                  <td style={{padding:"10px",fontWeight:600,color:C.koma}}>{o.ref}</td>
                  <td style={{padding:"10px",color:C.dark}}>{o.client}</td>
                  <td style={{padding:"10px",color:C.g}}>{o.agence}</td>
                  <td style={{padding:"10px"}}>{o.items}</td>
                  <td style={{padding:"10px",fontWeight:700}}>{fmtCFA(o.total)}</td>
                  <td style={{padding:"10px"}}><span style={{display:"flex",alignItems:"center",gap:3,fontSize:10}}>{o.mode==="livraison"?<Truck size={11} color={C.koma}/>:<Store size={11} color={C.mint}/>}{o.mode==="livraison"?"Livraison":"Retrait"}</span></td>
                  <td style={{padding:"10px"}}><StatusDot status={o.status}/></td>
                  <td style={{padding:"10px",color:C.gL,fontSize:11}}>{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// COCKPIT AGENCE V2
// ═══════════════════════════════════════════════
function CockpitV2({onNav}) {
  const ag = AGENCES.lpb[0]; // Makèpè
  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title={`Cockpit — ${ag.name}`} sub={`${ag.city} • Temps réel • ${ag.stockRefs} références en stock`}/>
      <div style={{padding:"20px 28px"}}>
        <div style={{display:"flex",gap:6,marginBottom:18,alignItems:"center"}}>
          <div style={{width:9,height:9,borderRadius:"50%",background:C.ok}}/>
          <span style={{fontSize:11,color:C.ok,fontWeight:600}}>Agence ouverte</span>
          <span style={{fontSize:11,color:C.gL,marginLeft:6}}>MAJ: il y a 2 min</span>
          <div style={{marginLeft:"auto",display:"flex",gap:6}}>
            {[{l:"Actualiser",i:RefreshCw},{l:"Réception stock",i:PackageOpen},{l:"Transfert",i:ArrowLeftRight}].map(a=>(
              <button key={a.l} style={{padding:"5px 12px",borderRadius:6,border:`1px solid ${C.gB}`,background:"#fff",fontSize:11,cursor:"pointer",color:C.g,display:"flex",alignItems:"center",gap:4}}><a.i size={11}/>{a.l}</button>
            ))}
            <button style={{padding:"5px 12px",borderRadius:6,border:"none",background:C.lpb,color:"#fff",fontSize:11,fontWeight:600,cursor:"pointer"}}>Arrêt journalier</button>
          </div>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(6, 1fr)",gap:10,marginBottom:18}}>
          <KPI icon={DollarSign} value={fmtK(ag.revenue)} label="CA du jour" trend={ag.trend} compact/>
          <KPI icon={Banknote} value={fmtK(ag.revenue*0.85)} label="Encaissé" compact/>
          <KPI icon={ShoppingBag} value={ag.orders} label="Commandes" compact/>
          <KPI icon={Package} value={fmt(ag.stockRefs)} label="Réf. stock" compact/>
          <KPI icon={AlertTriangle} value="5" label="Alertes stock" compact/>
          <KPI icon={Receipt} value="2" label="Retraits prévus" compact/>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14,marginBottom:18}}>
          {/* À préparer */}
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px"}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dark,display:"flex",alignItems:"center",gap:6}}><ClipboardList size={14} color={C.koma}/>À préparer <Badge bg={C.warnL} color={C.warn}>4</Badge></h3>
            {[
              {ref:"CMD-0418",cl:"BATIMEX",items:8,t:485000,time:"10:23"},
              {ref:"CMD-0417",cl:"M. Kamga",items:3,t:126500,time:"09:45"},
              {ref:"CMD-0416",cl:"SCI Horizon",items:5,t:342000,time:"09:12"},
              {ref:"CMD-0415",cl:"Artisan Nkolo",items:2,t:67000,time:"08:50"},
            ].map((c,i)=>(
              <div key={i} style={{padding:"8px 10px",borderRadius:8,background:i===0?C.warnL:C.gUL,marginBottom:6,cursor:"pointer"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}><span style={{fontSize:11,fontWeight:600,color:C.komaDark}}>{c.ref}</span><span style={{fontSize:9,color:C.gL}}>{c.time}</span></div>
                <div style={{fontSize:11,color:C.dark}}>{c.cl} • {c.items} art.</div>
                <div style={{fontSize:11,fontWeight:700,color:C.dark}}>{fmtCFA(c.t)}</div>
              </div>
            ))}
          </div>

          {/* Retraits */}
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px"}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dark,display:"flex",alignItems:"center",gap:6}}><Store size={14} color={C.mint}/>Retraits prévus <Badge bg={C.okL} color={C.ok}>2</Badge></h3>
            {[{ref:"CMD-0412",cl:"M. Tchinda",items:3,status:"ready",time:"14:00"},{ref:"CMD-0410",cl:"Ets Bello",items:7,status:"preparation",time:"16:00"}].map((c,i)=>(
              <div key={i} style={{padding:"8px 10px",borderRadius:8,background:C.gUL,marginBottom:6}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:2}}><span style={{fontSize:11,fontWeight:600,color:C.komaDark}}>{c.ref}</span><StatusDot status={c.status}/></div>
                <div style={{fontSize:11,color:C.dark}}>{c.cl} • {c.items} articles</div>
                <div style={{fontSize:10,color:C.gL}}>Retrait: {c.time}</div>
              </div>
            ))}
            <div style={{marginTop:8,padding:"8px 10px",borderRadius:8,background:C.komaLight}}>
              <div style={{display:"flex",alignItems:"center",gap:6}}><Truck size={12} color={C.koma}/><span style={{fontSize:11,fontWeight:600,color:C.komaDark}}>3 livraisons en cours</span></div>
              <div style={{fontSize:10,color:C.g,marginTop:2}}>BATIMEX (Makèpè) • MOEX Nguema (Bonabéri) • SCI Horizon (Bonamoussadi)</div>
            </div>
          </div>

          {/* Stocks critiques */}
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px"}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dark,display:"flex",alignItems:"center",gap:6}}><AlertTriangle size={14} color={C.danger}/>Stocks critiques</h3>
            {[
              {p:"BANDE D'ETANCHEITE 150MM",st:0,seuil:20},
              {p:"DELTAFIX BIDON 5L",st:8,seuil:15},
              {p:"BANDE A JOINT GRILLAGEE",st:0,seuil:10},
              {p:"LOTUSAN SEAU 15L",st:6,seuil:10},
              {p:"HYDROGRUND BIDON 10L",st:4,seuil:8},
            ].map((item,i)=>(
              <div key={i} style={{padding:"7px 10px",borderRadius:7,background:item.st===0?C.dangerL:C.warnL,marginBottom:5,borderLeft:`3px solid ${item.st===0?C.danger:C.warn}`}}>
                <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontSize:11,fontWeight:600,color:C.dark}}>{item.p}</span><span style={{fontSize:11,fontWeight:700,color:item.st===0?C.danger:C.warn}}>{item.st===0?"RUPTURE":`${item.st} u.`}</span></div>
                <div style={{fontSize:9,color:C.gL}}>Seuil: {item.seuil}</div>
              </div>
            ))}
            <button style={{width:"100%",padding:8,borderRadius:7,border:`1px solid ${C.koma}20`,background:C.komaLight,color:C.komaDark,fontSize:11,fontWeight:600,cursor:"pointer",marginTop:4}}>Lancer réappro →</button>
          </div>
        </div>

        {/* Top produits + actions rapides */}
        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:14}}>
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 18px"}}>
            <h3 style={{margin:"0 0 12px",fontSize:13,fontWeight:700,color:C.dark}}>Top produits du jour</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:8}}>
              {LPB_PRODUCTS.slice(0,6).map((p,i)=>(
                <div key={p.id} style={{padding:10,borderRadius:8,background:C.gUL,display:"flex",gap:8,alignItems:"center"}}>
                  <span style={{fontSize:10,fontWeight:700,color:i===0?C.lpb:C.g,width:16}}>#{i+1}</span>
                  <div><div style={{fontSize:11,fontWeight:600,color:C.dark}}>{p.ref}</div><div style={{fontSize:9,color:C.gL}}>{Math.floor(Math.random()*20+3)} vendus</div></div>
                </div>
              ))}
            </div>
          </div>
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 18px"}}>
            <h3 style={{margin:"0 0 12px",fontSize:13,fontWeight:700,color:C.dark}}>Actions rapides</h3>
            {[
              {l:"Arrêt journalier",i:CheckCircle,c:C.lpb},
              {l:"Inventaire rapide",i:ClipboardList,c:C.koma},
              {l:"Nouveau transfert",i:ArrowLeftRight,c:C.mint},
              {l:"Voir les écarts",i:CircleAlert,c:C.warn},
              {l:"Clôture journée",i:Clock,c:C.g},
            ].map((a,i)=>(
              <button key={i} style={{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",borderRadius:7,border:`1px solid ${C.gB}`,background:"#fff",cursor:"pointer",marginBottom:4,textAlign:"left"}}>
                <a.i size={14} color={a.c}/><span style={{fontSize:12,fontWeight:500,color:C.dark}}>{a.l}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PILOTAGE V2
// ═══════════════════════════════════════════════
function PilotageV2({onNav}) {
  const ags = AGENCES.lpb;
  const totStock = ags.reduce((s,a)=>s+a.stockValue,0);
  const totRev = ags.reduce((s,a)=>s+a.revenueMonth,0);

  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Pilotage stratégique" sub="Stock • Finances • Ventes — Réseau LPB consolidé"/>
      <div style={{padding:"20px 28px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:14,marginBottom:20}}>
          {[
            {icon:Warehouse,value:fmtK(totStock)+" F",label:"Valeur stock réseau",sub:"4 agences • 4 457 références",bg:`linear-gradient(135deg, ${C.dark}, ${C.dark3})`,color:"#fff"},
            {icon:TrendingUp,value:fmtK(totRev)+" F",label:"CA mensuel",sub:"+12.4% vs mois précédent",bg:`linear-gradient(135deg, ${C.komaDark}, ${C.koma})`,color:"#fff"},
            {icon:PieChart,value:"28.9%",label:"Marge brute consolidée",sub:"+1.2 pts vs objectif",bg:`linear-gradient(135deg, ${C.mint}, ${C.mintDark})`,color:"#fff"},
          ].map((k,i)=>(
            <div key={i} style={{background:k.bg,borderRadius:14,padding:"20px 22px",position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",right:-25,bottom:-25,width:100,height:100,borderRadius:"50%",background:"rgba(255,255,255,0.06)"}}/>
              <k.icon size={18} color={k.color} style={{marginBottom:6,opacity:0.8}}/>
              <div style={{fontSize:24,fontWeight:800,color:k.color,fontFamily:font}}>{k.value}</div>
              <div style={{fontSize:11,color:`${k.color}aa`}}>{k.label}</div>
              <div style={{fontSize:10,color:`${k.color}66`,marginTop:2}}>{k.sub}</div>
            </div>
          ))}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:20}}>
          {/* Stock par agence */}
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 20px"}}>
            <h3 style={{margin:"0 0 12px",fontSize:13,fontWeight:700,color:C.dark,display:"flex",alignItems:"center",gap:6}}><Warehouse size={14} color={C.koma}/>Valeur stock par agence</h3>
            {ags.map((ag,i)=>{
              const pct=(ag.stockValue/totStock)*100;
              return(
                <div key={ag.id} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}><span style={{fontSize:12,fontWeight:500,color:C.dark}}>{ag.name}</span><span style={{fontSize:12,fontWeight:700}}>{fmtK(ag.stockValue)} F</span></div>
                  <div style={{width:"100%",height:6,borderRadius:3,background:C.gUL}}><div style={{width:`${pct}%`,height:"100%",borderRadius:3,background:i%2===0?C.koma:C.mint}}/></div>
                  <div style={{display:"flex",justifyContent:"space-between",marginTop:2}}><span style={{fontSize:9,color:C.gL}}>{pct.toFixed(1)}% du total</span><span style={{fontSize:9,color:C.gL}}>{ag.stockRefs} réf.</span></div>
                </div>
              );
            })}
          </div>
          {/* Encaissements */}
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 20px"}}>
            <h3 style={{margin:"0 0 12px",fontSize:13,fontWeight:700,color:C.dark,display:"flex",alignItems:"center",gap:6}}><Coins size={14} color={C.mint}/>Encaissements du mois</h3>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
              <div style={{background:C.okL,borderRadius:10,padding:12,textAlign:"center"}}><div style={{fontSize:18,fontWeight:800,color:C.ok}}>{fmtK(totRev*0.82)}</div><div style={{fontSize:10,color:C.ok}}>Encaissé</div></div>
              <div style={{background:C.warnL,borderRadius:10,padding:12,textAlign:"center"}}><div style={{fontSize:18,fontWeight:800,color:C.warn}}>{fmtK(totRev*0.18)}</div><div style={{fontSize:10,color:C.warn}}>En attente</div></div>
            </div>
            {ags.map(ag=>(
              <div key={ag.id} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.gUL}`,fontSize:12}}>
                <span style={{color:C.dark}}>{ag.name}</span>
                <div style={{textAlign:"right"}}><span style={{fontWeight:700}}>{fmtK(ag.revenueMonth*0.82)} F</span><span style={{fontSize:9,color:C.ok,marginLeft:6}}>82%</span></div>
              </div>
            ))}
          </div>
        </div>

        {/* Analytics triples */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 18px"}}>
            <h4 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:C.dark,display:"flex",alignItems:"center",gap:5}}><TrendingUp size={13} color={C.ok}/>Top ventes mois</h4>
            {[{n:"FOURRURE T47 / 3M",q:342,r:1026000},{n:"RAIL R48 / 3M",q:298,r:894000},{n:"VIS 25 Paquet 1000",q:280,r:2380000},{n:"MONTANT M48 / 3M",q:256,r:896000},{n:"HYDROL BIDON 5L",q:167,r:5845000}].map((p,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:`1px solid ${C.gUL}`}}>
                <span style={{width:16,fontSize:10,fontWeight:700,color:C.koma}}>#{i+1}</span>
                <div style={{flex:1}}><div style={{fontSize:11,fontWeight:600,color:C.dark}}>{p.n}</div><div style={{fontSize:9,color:C.gL}}>{p.q} unités</div></div>
                <span style={{fontSize:11,fontWeight:700}}>{fmtK(p.r)} F</span>
              </div>
            ))}
          </div>
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 18px"}}>
            <h4 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:C.dark,display:"flex",alignItems:"center",gap:5}}><AlertTriangle size={13} color={C.danger}/>Ruptures & critiques</h4>
            {[{n:"BANDE D'ETANCHEITE 150MM",st:0,ag:"Makèpè"},{n:"BANDE A JOINT GRILLAGEE",st:0,ag:"Réseau"},{n:"DELTAFIX BIDON 5L",st:3,ag:"Elig-Edzoa"},{n:"BANDE D'ARASE 0.36*50M",st:0,ag:"Réseau"},{n:"BANDE ADHESIVE",st:0,ag:"Réseau"}].map((p,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:`1px solid ${C.gUL}`}}>
                <div style={{width:7,height:7,borderRadius:"50%",background:p.st===0?C.danger:C.warn}}/>
                <div style={{flex:1}}><div style={{fontSize:11,fontWeight:600,color:C.dark}}>{p.n}</div><div style={{fontSize:9,color:C.gL}}>{p.ag}</div></div>
                <span style={{fontSize:11,fontWeight:700,color:p.st===0?C.danger:C.warn}}>{p.st===0?"Rupture":`${p.st} u.`}</span>
              </div>
            ))}
          </div>
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 18px"}}>
            <h4 style={{margin:"0 0 10px",fontSize:12,fontWeight:700,color:C.dark,display:"flex",alignItems:"center",gap:5}}><Clock size={13} color={C.gL}/>Produits dormants (30j+)</h4>
            {[{n:"ARSTYL R15 ROZASSA",d:45,v:0,ag:"Makèpè"},{n:"Film sous dalle",d:38,v:95000,ag:"Elig-Edzoa"},{n:"PLAQUE FLAMME",d:35,v:210000,ag:"Elig-Edzoa"},{n:"BANDE ADHESIVE",d:32,v:0,ag:"Réseau"},{n:"BOITIER DEBELEX",d:31,v:0,ag:"Elig-Effa"}].map((p,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:`1px solid ${C.gUL}`}}>
                <span style={{fontSize:9,fontWeight:600,color:C.gL,width:24}}>{p.d}j</span>
                <div style={{flex:1}}><div style={{fontSize:11,fontWeight:600,color:C.dark}}>{p.n}</div><div style={{fontSize:9,color:C.gL}}>{p.ag}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// PANIER V2
// ═══════════════════════════════════════════════
function CartV2({onNav}) {
  const items = [{...LPB_PRODUCTS[6],qty:12},{...LPB_PRODUCTS[8],qty:8},{...LPB_PRODUCTS[20],qty:2},{...LPB_PRODUCTS[11],qty:6}];
  const sub = items.reduce((s,i)=>s+(i.pricePro||i.price)*i.qty,0);
  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Panier" sub="4 articles • Chantier: Villa Ndongo — Phase Cloisons"/>
      <div style={{padding:"20px 28px",display:"flex",gap:20}}>
        <div style={{flex:1}}>
          <div style={{background:C.komaLight,borderRadius:10,padding:"10px 14px",marginBottom:16,display:"flex",alignItems:"center",gap:6}}>
            <Building2 size={14} color={C.komaDark}/><span style={{fontSize:12,color:C.komaDark}}>Projet: <b>Villa Ndongo</b> — Lot: Cloisons sèches — Phase: Second œuvre</span>
          </div>
          {items.map(it=>(
            <div key={it.id} style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:14,marginBottom:10,display:"flex",gap:14,alignItems:"center"}}>
              <ProductVisual product={it} size={70}/>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:700,color:C.dark}}>{it.name}</div>
                <div style={{fontSize:11,color:C.gL}}>{it.unit} • {it.cat}</div>
                <div style={{fontSize:12,color:C.ok,fontWeight:600,marginTop:3}}>{fmtCFA(it.pricePro||it.price)} / u. (pro)</div>
              </div>
              <div style={{display:"flex",alignItems:"center",border:`1px solid ${C.gB}`,borderRadius:6}}>
                <button style={{padding:"5px 8px",border:"none",background:"transparent",cursor:"pointer"}}><Minus size={12} color={C.g}/></button>
                <span style={{padding:"5px 10px",fontWeight:700,fontSize:13}}>{it.qty}</span>
                <button style={{padding:"5px 8px",border:"none",background:"transparent",cursor:"pointer"}}><Plus size={12} color={C.g}/></button>
              </div>
              <div style={{textAlign:"right",minWidth:90}}><div style={{fontSize:14,fontWeight:700}}>{fmtCFA((it.pricePro||it.price)*it.qty)}</div></div>
            </div>
          ))}
          {/* Logistics */}
          <div style={{background:"#fff",borderRadius:12,border:`1px solid ${C.gB}`,padding:14,marginTop:6}}>
            <h3 style={{margin:"0 0 10px",fontSize:13,fontWeight:700,color:C.dark}}>Logistique chantier</h3>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
              <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Adresse chantier</div><div style={{fontSize:12,color:C.dark,fontWeight:500}}>Bonamoussadi, Lot 245, Douala</div></div>
              <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Date souhaitée</div><div style={{fontSize:12,color:C.dark,fontWeight:500}}>22/04/2026</div></div>
              <div><div style={{fontSize:10,color:C.gL,marginBottom:3}}>Contact réception</div><div style={{fontSize:12,color:C.dark,fontWeight:500}}>Chef Nkolo — 6 99 XX XX XX</div></div>
            </div>
          </div>
        </div>
        <div style={{width:300}}>
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"20px",position:"sticky",top:16}}>
            <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:700,color:C.dark}}>Récapitulatif</h3>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6,fontSize:12}}><span style={{color:C.g}}>Sous-total (pro)</span><span style={{fontWeight:600}}>{fmtCFA(sub)}</span></div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6,fontSize:12}}><span style={{color:C.g}}>Livraison chantier</span><span style={{fontWeight:600}}>15 000 FCFA</span></div>
            <div style={{borderTop:`1px solid ${C.gB}`,paddingTop:10,marginTop:10,display:"flex",justifyContent:"space-between"}}><span style={{fontSize:14,fontWeight:700}}>Total</span><span style={{fontSize:17,fontWeight:800,color:C.koma}}>{fmtCFA(sub+15000)}</span></div>
            <button style={{width:"100%",padding:12,borderRadius:10,border:"none",background:C.koma,color:"#fff",fontSize:13,fontWeight:700,cursor:"pointer",marginTop:16,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>Valider la commande <ChevronRight size={14}/></button>
            <button style={{width:"100%",padding:10,borderRadius:10,border:`1px solid ${C.gB}`,background:"#fff",color:C.g,fontSize:12,cursor:"pointer",marginTop:6,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}><FileText size={13}/>Transformer en devis</button>
            <button style={{width:"100%",padding:10,borderRadius:10,border:`1px solid ${C.gB}`,background:"#fff",color:C.g,fontSize:12,cursor:"pointer",marginTop:4,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}><BookOpen size={13}/>Sauvegarder comme liste</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// ADMIN KOMA V2
// ═══════════════════════════════════════════════
function AdminV2() {
  return (
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <TopBar title="Gouvernance Marketplace" sub="Administration KOMA Supply — Vue globale"/>
      <div style={{padding:"20px 28px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(6, 1fr)",gap:10,marginBottom:20}}>
          <KPI icon={Globe} value="3" label="Partenaires actifs" compact/>
          <KPI icon={Package} value="248" label="Produits validés" compact/>
          <KPI icon={Clock} value="6" label="En validation" compact/>
          <KPI icon={ShoppingBag} value="98" label="Commandes/mois" trend={18} compact/>
          <KPI icon={DollarSign} value="4.2M" label="GMV mensuel" trend={12} compact/>
          <KPI icon={Coins} value="628K" label="Commissions" compact/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"5fr 3fr",gap:14,marginBottom:20}}>
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 20px"}}>
            <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:700,color:C.dark}}>Partenaires vendeurs</h3>
            {[
              {name:"LPB — Les Pros du Bâtiment",ags:4,prods:162,status:"active",rev:"2.8M",badge:"Stratégique",c:C.lpb},
              {name:"TROPICAL",ags:2,prods:64,status:"active",rev:"1.1M",badge:null,c:C.trop},
              {name:"SOREPCO",ags:1,prods:42,status:"active",rev:"280K",badge:null,c:C.sor},
            ].map((p,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:14,padding:"12px 0",borderBottom:`1px solid ${C.gUL}`}}>
                <div style={{width:40,height:40,borderRadius:10,background:`${p.c}12`,display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontWeight:700,fontSize:10,color:p.c}}>{p.name.substring(0,3)}</span></div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:13,fontWeight:600,color:C.dark}}>{p.name}</span>{p.badge&&<Badge bg={C.lpbL} color={C.lpb}>{p.badge}</Badge>}</div>
                  <div style={{fontSize:11,color:C.gL}}>{p.ags} agences • {p.prods} produits</div>
                </div>
                <div style={{textAlign:"right"}}><div style={{fontSize:13,fontWeight:700}}>{p.rev} FCFA</div><div style={{display:"flex",alignItems:"center",gap:3,justifyContent:"flex-end"}}><div style={{width:6,height:6,borderRadius:"50%",background:C.ok}}/><span style={{fontSize:10,color:C.ok}}>Actif</span></div></div>
              </div>
            ))}
          </div>
          <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 20px"}}>
            <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:700,color:C.dark}}>Revenus plateforme</h3>
            <div style={{background:C.komaLight,borderRadius:10,padding:14,textAlign:"center",marginBottom:14}}><div style={{fontSize:22,fontWeight:800,color:C.komaDark}}>628K FCFA</div><div style={{fontSize:11,color:C.komaDark}}>Commissions du mois</div></div>
            {[{l:"Commission LPB (5%)",v:"420K"},{l:"Commission TROPICAL (5%)",v:"178K"},{l:"Commission SOREPCO (5%)",v:"30K"}].map((r,i)=>(
              <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.gUL}`,fontSize:12}}><span style={{color:C.g}}>{r.l}</span><span style={{fontWeight:600}}>{r.v}</span></div>
            ))}
          </div>
        </div>
        <div style={{background:"#fff",borderRadius:14,border:`1px solid ${C.gB}`,padding:"16px 20px"}}>
          <h3 style={{margin:"0 0 14px",fontSize:14,fontWeight:700,color:C.dark}}>Produits en attente de validation</h3>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:10}}>
            {[
              {n:"LISOMAT STOP GOTERAS ROUGE",p:"LPB",cat:"Étanchéité"},
              {n:"CHAMELEON POT 2.5L NOIR",p:"LPB",cat:"Peinture"},
              {n:"Maille fibre de verre 1.1x50M",p:"LPB",cat:"Accessoires"},
              {n:"TUYAU PVC PRESSION 110",p:"SOREPCO",cat:"Plomberie"},
              {n:"CHEVRON 6x8 BARRE 4M",p:"TROPICAL",cat:"Bois"},
              {n:"SABLE FIN TAMISÉ M3",p:"TROPICAL",cat:"Agrégats"},
            ].map((p,i)=>(
              <div key={i} style={{padding:12,borderRadius:10,border:`1px solid ${C.warnL}`,background:"#FFFDF7"}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{fontSize:12,fontWeight:600,color:C.dark}}>{p.n}</span></div>
                <div style={{fontSize:10,color:C.gL,marginBottom:8}}>{p.p} • {p.cat}</div>
                <div style={{display:"flex",gap:6}}><button style={{flex:1,padding:5,borderRadius:5,border:"none",background:C.ok,color:"#fff",fontSize:10,fontWeight:600,cursor:"pointer"}}>Valider</button><button style={{flex:1,padding:5,borderRadius:5,border:`1px solid ${C.danger}`,background:"#fff",color:C.danger,fontSize:10,fontWeight:600,cursor:"pointer"}}>Refuser</button></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════
export default function KomaSupplyV2() {
  const [page, setPage] = useState("home");
  const render = () => {
    switch(page) {
      case "home": return <HomeV2 onNav={setPage}/>;
      case "catalogue": return <CatalogueV2 onNav={setPage}/>;
      case "product": return <ProductV2 onNav={setPage}/>;
      case "cart": return <CartV2 onNav={setPage}/>;
      case "dashboard": return <DashboardV2 onNav={setPage}/>;
      case "agence": return <CockpitV2 onNav={setPage}/>;
      case "pilotage": return <PilotageV2 onNav={setPage}/>;
      case "admin": return <AdminV2/>;
      default: return <HomeV2 onNav={setPage}/>;
    }
  };
  return (
    <div style={{display:"flex",fontFamily:font,minHeight:"100vh",background:C.bg}}>
      <link href={fontLink} rel="stylesheet"/>
      <SideNav active={page} onNav={setPage}/>
      <div style={{flex:1,overflow:"auto",maxHeight:"100vh"}}>{render()}</div>
    </div>
  );
}
