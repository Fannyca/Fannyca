# Auth Testing Playbook

## Step 1: MongoDB Verification
```
mongosh
use marti_riba_db
db.users.find({role: "admin"}).pretty()
```
- Admin user must exist with bcrypt hash starting with `$2b$`.
- Indexes: users.email (unique), login_attempts.identifier, password_reset_tokens.expires_at (TTL).

## Step 2: API Testing (use REACT_APP_BACKEND_URL)
```
curl -c cookies.txt -X POST $URL/api/auth/login -H "Content-Type: application/json" -d '{"email":"admin@martiriba.com","password":"MartiRiba2026!"}'
cat cookies.txt
curl -b cookies.txt $URL/api/auth/me
```
- Login returns admin user object and sets `access_token` + `refresh_token` httpOnly cookies.
- `/api/auth/me` returns the same user using those cookies.

## Step 3: Protected Admin CRUD
```
curl -b cookies.txt -X POST $URL/api/admin/artworks -H "Content-Type: application/json" -d '{"title":"Test","subject":"Test","category":"editorial","image_url":"https://..."}'
curl $URL/api/artworks   # public list
curl -b cookies.txt -X DELETE $URL/api/admin/artworks/<id>
```
