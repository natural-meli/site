# Books API the front end expects
All requests send `Authorization: Bearer <token>`. Plans: Regular, Premium, VIP.

- `GET /api/books` (public): `{categories:[{id,name,tier,section}], books:[{id,title,hook,tier,cover,cats:[],status:"published"|"coming-soon"}]}`. No chapter text. Omit drafts; apply scheduled release dates.
- `GET /api/books/:id` (signed-in member): `{chapters:[{title,html}]}`. Return 403 if the member's plan is below the book's tier.
- `GET /api/admin/workshop` (admin only): the saved workshop document `{books,cats,catNames,stats,words,name}`; `{books:[]}` when empty.
- `PUT /api/admin/workshop` (admin only): saves that document. Includes chapter text and base64 covers, so allow large bodies.
- `/api/member/entitlements` and `/api/auth/me` supply plan and profile.
- `GET /api/books` must also return `settings` (from the saved workshop document), each category's `cover`, and `plans:[{name:"Regular"|"Premium"|"VIP",dollars:"$14.90",tk:1490}]` taken from the billing data (`tk` is the token price).
