# EpicReads Frontend

The static website for EpicReads, a landing page where visitors request a
free ebook. It is hosted on Amazon S3 and delivered through CloudFront.

## Page sections
Home, book introduction, chapter preview, author, reader reviews, and the
ebook request form with contact details. The text and reviews are sample
content for this demo.

## Folder layout
- `index.html`: the page and the form script
- `css/`: Bootstrap, icons and the template stylesheet
- `js/`: jQuery, Bootstrap and page scripts
- `images/`: pictures used on the page

## How the form works
The script sends the visitor's name and email to API Gateway. A Lambda
function saves the request and emails the site owner, who then sends the ebook.

## Setup
1. Replace `YOUR_API_URL` in `index.html` with your API Gateway invoke URL.
2. In the Lambda code, set `Access-Control-Allow-Origin` to your website
   address, and allow the same address in the API Gateway CORS settings.
3. Upload these files to your S3 bucket.

## Credits
- Page template: TemplateMo 588 (ebook landing). Its terms of use apply.
- Starting project: Pravin Mishra's course,
  https://github.com/pravinmishraaws/Ebook
- Changes in this version: EpicReads text and my own API connection.