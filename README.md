# DropLive
Educational image-sharing app, Express 5 + JavaScript + MongoDB + Cloudinary + Socket.IO + Axios. Node 22 recommended.

## Setup
1. npm install
2. Copy .env.example to .env (PowerShell: Copy-Item .env.example .env).
3. Start local MongoDB or set an Atlas URI. Fill Cloudinary credentials from its dashboard. Never commit .env.
4. npm run dev; open http://localhost:3000.
5. npm test; npm start (stop dev first).

## API
GET /api/items, GET /api/items/:id, POST /api/items, PATCH /api/items/:id, DELETE /api/items/:id.
POST uses multipart form-data title, description, file. PATCH accepts optional same fields or JSON title/description. JPEG/PNG/WebP only, 5 MiB max. Socket events online_users, item_created, item_updated, item_deleted. Quotes via DummyJSON; failure is nonfatal. UI uses same origin, so no cross-origin CORS configuration needed.

## Manual integration tests
- POST valid PNG -> 201; verify MongoDB and Cloudinary and quote in UI.
- POST without title/file -> 400; wrong MIME or fake signature -> 415; >5 MiB -> 413.
- GET list and item -> 200; invalid ID -> 400; unknown valid ID -> 404.
- PATCH with new file -> 200; verify new publicId and old asset deleted; cleanupPending should be false.
- DELETE -> 200; verify record and asset gone; cleanupPending should be false.
- Open two browser tabs, verify count, create/update/delete in one, verify other refreshes automatically; close one tab, verify count falls.
- Disconnect external quote API, verify upload still succeeds and UI shows unavailable quote.

## Limitations
Educational local demo, no authentication or ownership checks; do not expose publicly without access control and rate limiting. Signature checks are not full image decoding. MongoDB and Cloudinary are separate systems: failed cloud cleanup is reported and logged for manual retry; production should use a durable cleanup queue. Online count is connections, not unique people. Full integration requires installed dependencies, MongoDB and Cloudinary credentials. Validation unit tests run independently with npm test.
