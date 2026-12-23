   # AspirantsCafe

**Your Knowledge Hub. Your Success Journey.**

AspirantsCafe is a modern, responsive, cloud-ready academic resource and notes sharing platform built for university students and competitive examination aspirants. It provides an organized digital library for lecture notes, solved previous-year question papers (PYQs), presentations, assignments, and interview preparation guides.

---

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router DOM, Lucide React
- **State & Persistence:** React Context API + `localStorage` (MVP mock persistence)
- **Planned AWS Cloud Architecture:**
  - **AWS Amplify:** Frontend CI/CD hosting
  - **Amazon Cognito:** User authentication & password recovery
  - **Amazon S3:** Document storage and pre-signed URLs
  - **Amazon API Gateway + AWS Lambda:** Serverless REST APIs
  - **Amazon DynamoDB:** Resource metadata and user activity
  - **Amazon CloudWatch:** Application monitoring and logs

---

## Project Structure

```text
src/
  assets/
  components/
    common/       # Logo, SearchBar, ToastContainer
    layout/       # Navbar, Sidebar, Footer, AppLayout
    resources/    # ResourceCard (grid & list views)
  context/        # AppContext (auth, resources, theme, toasts)
  data/           # Realistic mock academic resources, categories, stats
  hooks/          # useApp hook
  pages/          # Landing, Dashboard, Library, Details, Upload, Auth, Profile
  services/       # awsConfig.js, authService.js, resourceService.js
  utils/          # formatters.js
  App.jsx
  main.jsx
  index.css
```

---

## Routes Implemented

- `/` — Landing Page (Hero, search, 12 academic categories, featured & recent resources, stats, benefits)
- `/dashboard` — Student Dashboard (Metrics, quick upload, recently accessed, popular resources, activity overview)
- `/resources` — Resource Library (Search, category/subject/semester/file-type filters, sort by latest/popular, grid/list view, load-more pagination)
- `/resources/:id` — Resource Details (Full metadata, tags, download counter, related resources)
- `/upload` — Upload Resources (Drag-and-drop, file validation, metadata form, mock upload progress)
- `/login` — Sign In (Validation, password visibility toggle, demo credentials helper)
- `/register` — Create Account
- `/forgot-password` — Password Recovery
- `/profile` — User Profile, Uploaded Resources, Download Activity, Account Settings

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

---

## Mocked Features vs. Future AWS Integration

### Currently Mocked (Frontend MVP)
- **Authentication (`src/services/authService.js`):** Sign in, sign up, profile updates, and password reset are simulated asynchronously and persisted in `localStorage`.
- **File Uploads (`src/pages/UploadResourcePage.jsx`):** Files are validated client-side (type & size) with a simulated upload progress bar; metadata is saved to `localStorage`.
- **Resource Catalog & Downloads (`src/services/resourceService.js`):** Initialized from `src/data/mockData.js` and persisted in `localStorage`, tracking view history and download counts locally.

### Ready for AWS Integration
- `src/services/awsConfig.js` defines placeholder endpoints and configuration structure (no real credentials or secrets included).
- `authService` and `resourceService` expose clean async boundaries so Amazon Cognito, API Gateway, Lambda, DynamoDB, and S3 pre-signed URLs can be integrated without rewriting UI components.
