# RentSetu Project Structure

This project has been split into two parts:

## 1. Frontend (`rentsetu-frontend`)
*Note: Please rename the existing `rentsetu` folder to `rentsetu-frontend`.*

- **Tech Stack**: Next.js 14, Tailwind CSS, Zustand, Framer Motion.
- **Port**: 3000
- **Command**: `npm run dev`

## 2. Backend (`rentsetu-backend`)
- **Tech Stack**: Node.js, Express, Supabase Client.
- **Port**: 4000
- **Command**: 
  ```bash
  cd rentsetu-backend
  npm install
  npm run dev
  ```

## Setup Instructions

1. **Rename Folder**: Rename the folder `rentsetu` to `rentsetu-frontend`.
2. **Backend Setup**:
   - Go to `rentsetu-backend`.
   - Create `.env` file with:
     ```env
     PORT=4000
     SUPABASE_URL=your_supabase_url
     SUPABASE_ANON_KEY=your_supabase_key
     ```
3. **Frontend Setup**:
   - Go to `rentsetu-frontend`.
   - Update `.env.local` to point to the backend if needed (currently it still uses internal API routes).
   
## Architecture Transition
To fully switch to the separate backend:
1. Start the Backend server on port 4000.
2. Update Frontend `NEXT_PUBLIC_API_URL` to `http://localhost:4000/api`.
