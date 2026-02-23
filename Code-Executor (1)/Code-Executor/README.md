
# Full Stack E-Commerce Store

Šis projekts ir pilnībā strādājošs internetveikals ar modernu UI, autentifikāciju, grozu un admin paneli.

## Tehnoloģijas

### Backend (server/)
- **Node.js + Express**: REST API serveris.
- **Drizzle ORM + PostgreSQL**: Datu bāzes pārvaldība un migrācijas.
- **Zod**: Datu validācija (DTO).
- **Session Auth**: Autentifikācija ar token-based pieeju (simulēta JWT priekš frontend).

### Frontend (client/)
- **React + Vite**: Ātra un moderna frontend izstrāde.
- **TypeScript**: Statiskā tipu pārbaude.
- **Tailwind CSS + Shadcn UI**: Moderns un responsīvs dizains.
- **Zustand**: State management (grozs, auth).
- **React Query**: Datu iegūšana un kešošana.
- **React Hook Form + Zod**: Formu validācija.

## Priekšnosacījumi

- Node.js 18+
- PostgreSQL datu bāze (konfigurēta caur `DATABASE_URL`)

## Palaišana

### Backend & Frontend (Vienlaicīgi)

Projekts ir konfigurēts, lai palaistu gan frontend, gan backend ar vienu komandu:

```bash
npm run dev
```

Tas palaidīs serveri uz port 5000 (proxy priekš frontend uz port 5173).

### Datu bāzes migrācijas

Ja nepieciešams atjaunot datu bāzes shēmu:

```bash
npm run db:push
```

## Funkcionalitāte

- **Autentifikācija**: Reģistrācija un Login (Customer/Admin).
- **Preču katalogs**: Saraksts, meklēšana, filtrēšana pēc kategorijas.
- **Grozs**: Pievienot, mainīt daudzumu, izņemt preces.
- **Pasūtījumi**: Izveidot pasūtījumu (Checkout), apskatīt vēsturi.
- **Admin Panelis**: Pievienot kategorijas un produktus.

## API Endpoints

### Auth
- `POST /api/auth/register` - Reģistrēt jaunu lietotāju.
- `POST /api/auth/login` - Ielogoties.

### Products
- `GET /api/products` - Iegūt visus produktus (ar meklēšanu/filtru).
- `GET /api/products/:id` - Iegūt vienu produktu.
- `POST /api/products` (Admin) - Izveidot produktu.

### Categories
- `GET /api/categories` - Iegūt kategorijas.
- `POST /api/categories` (Admin) - Izveidot kategoriju.

### Orders
- `GET /api/orders` - Iegūt lietotāja pasūtījumus (Admin redz visus).
- `POST /api/orders` - Izveidot jaunu pasūtījumu.

## Test User

- **Email**: `admin@shop.lv`
- **Password**: `Admin123!`
