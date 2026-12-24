# Supabase database

Project: `kenya-attachment-platform`

- Project reference: `lgyxwkgtpkonblcbdimb`
- Region: `ap-south-1` (Mumbai)
- API URL: `https://lgyxwkgtpkonblcbdimb.supabase.co`
- Storage bucket: `student-documents` (private)

The initial hosted migration creates profiles, institutions and institution members, student profiles, companies and company members, branches, opportunities, applications, placements, logbook entries and comments, private documents, accommodation listings, Skills Academy courses and enrollments, notifications, and audit logs.

Row-level security is enabled on all public tables. This is a foundation, not a finished authorization system: lecturer assignment workflows, admin provisioning, company access to applicant documents, placement acceptance automation, and secure API-key/webhook operations still need dedicated server-side functions and policy tests.

## Client configuration

Copy `.env.example` to `.env.local` and set the Supabase publishable key. Publishable keys are intended for browser use. Never add a service-role key or secret key to frontend code or Git.

For GitHub Pages, add repository Actions variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

The private Storage bucket currently permits authenticated users to manage files only inside a folder named with their auth UUID.
