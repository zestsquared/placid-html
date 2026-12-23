# Bilingual infrastructure website

A responsive, static German/English one-page website. No build step or framework required.

## Before publishing: edit these values

Open `script.js` and update:

- `brand`: final company/brand name
- `email`: real business contact email
- `linkedin`: real company or professional LinkedIn URL
- `defaultLanguage`: `de` or `en`

Also update the page title and meta description in `index.html` if the final brand or positioning changes.

## Important legal launch checklist (Germany)

The `impressum.html` and `datenschutz.html` files are deliberately placeholders. Replace them before making the site publicly available. Have the legal details and privacy text checked for your actual business and services. In particular, consider hosting logs, contact email processing, fonts, analytics, cookies, and any third-party services. The current page loads Google Fonts; self-host the fonts or remove the Google Fonts links if you want to avoid that third-party request.

Do not publish placeholder contact details or claim certifications, customer references, response times, security guarantees or service coverage you cannot substantiate.

## Local preview

Open `index.html` in a browser. For a more realistic local preview, run from this directory:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy to a DigitalOcean Droplet (Nginx)

1. Create a small Ubuntu LTS Droplet. For a static landing page, a basic low-cost plan is sufficient.
2. Point your domain's DNS `A` record to the Droplet IPv4 address. Add an `AAAA` record only if IPv6 is configured on the Droplet.
3. Connect over SSH and install Nginx:

```bash
sudo apt update
sudo apt install -y nginx
sudo mkdir -p /var/www/your-brand
```

4. Upload the contents of this folder to `/var/www/your-brand/`. From your local computer, one option is:

```bash
scp -r ./* root@YOUR_DROPLET_IP:/var/www/your-brand/
```

5. Create an Nginx site configuration:

```bash
sudo nano /etc/nginx/sites-available/your-brand
```

Paste, replacing `example.de` with your domain:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name example.de www.example.de;

    root /var/www/your-brand;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    location ~* \.(css|js|svg|png|jpg|jpeg|webp|ico)$ {
        expires 7d;
        add_header Cache-Control "public";
    }
}
```

6. Enable the site and validate Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/your-brand /etc/nginx/sites-enabled/your-brand
sudo nginx -t
sudo systemctl reload nginx
```

7. Enable HTTPS using Let's Encrypt / Certbot:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d example.de -d www.example.de
```

Follow the prompts and test renewal:

```bash
sudo certbot renew --dry-run
```

8. Visit your domain and test both languages, mobile layout, email and LinkedIn links, legal pages, and HTTPS.

### Alternative: DigitalOcean App Platform

You can also deploy this as a static site using DigitalOcean App Platform. Connect a GitHub repository containing these files, select Static Site, set the source directory to `/`, and deploy. Add your custom domain in the App Platform settings and follow the DNS instructions shown there. This avoids managing an operating-system server.

## Suggested next improvements

- Replace the working brand with the selected name and matching domain.
- Add a real project/case study only after you have permission and a verifiable result.
- Add a clearly scoped paid Infrastructure Check offer and a short FAQ.
- Consider a contact form only when you have a suitable form handler and privacy notice.
