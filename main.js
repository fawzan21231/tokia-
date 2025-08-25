// Dynamic header/footer include
document.addEventListener('DOMContentLoaded', () => {
	includePart('header-include','header.html');
	includePart('footer-include','footer.html');
	renderTools();
	setupSearch();
});

function includePart(targetId, url){
	const el = document.getElementById(targetId);
	if(!el) return;
	fetch(url).then(r=>r.text()).then(html=>{el.innerHTML = html}).catch(()=>{
		el.innerHTML = '<div class="muted">Failed to load component.</div>';
	});
}

// Catalog of tools (name, slug, category)
const TOOL_CATALOG = [
	// Image Tools
	{name:'Image to PNG Converter', slug:'image-to-png.html', category:'Image Tools'},
	{name:'Image to JPG Converter', slug:'image-to-jpg.html', category:'Image Tools'},
	{name:'Image Resizer', slug:'image-resizer.html', category:'Image Tools'},
	{name:'Image Compressor', slug:'image-compressor.html', category:'Image Tools'},
	{name:'Image Cropper', slug:'image-cropper.html', category:'Image Tools'},
	{name:'Convert Image to Base64', slug:'image-to-base64.html', category:'Image Tools'},
	{name:'Convert WebP to PNG', slug:'webp-to-png.html', category:'Image Tools'},
	{name:'GIF Maker', slug:'gif-maker.html', category:'Image Tools'},
	{name:'QR Code Generator', slug:'qr-code-generator.html', category:'Image Tools'},
	{name:'Screenshot to PDF Converter', slug:'screenshot-to-pdf.html', category:'Image Tools'},
	// SEO Tools
	{name:'Meta Tag Generator', slug:'meta-tag-generator.html', category:'SEO Tools'},
	{name:'Keyword Density Checker', slug:'keyword-density-checker.html', category:'SEO Tools'},
	{name:'Sitemap Generator', slug:'sitemap-generator.html', category:'SEO Tools'},
	{name:'Robots.txt Generator', slug:'robots-txt-generator.html', category:'SEO Tools'},
	{name:'Google Index Checker', slug:'google-index-checker.html', category:'SEO Tools'},
	{name:'Domain Authority Checker', slug:'domain-authority-checker.html', category:'SEO Tools'},
	{name:'Backlink Checker', slug:'backlink-checker.html', category:'SEO Tools'},
	{name:'Page Speed Checker', slug:'page-speed-checker.html', category:'SEO Tools'},
	{name:'XML Sitemap Validator', slug:'xml-sitemap-validator.html', category:'SEO Tools'},
	{name:'Mobile-Friendly Test', slug:'mobile-friendly-test.html', category:'SEO Tools'},
	// Text Tools
	{name:'Word Counter', slug:'word-counter.html', category:'Text Tools'},
	{name:'Character Counter', slug:'character-counter.html', category:'Text Tools'},
	{name:'Case Converter', slug:'case-converter.html', category:'Text Tools'},
	{name:'Plagiarism Checker', slug:'plagiarism-checker.html', category:'Text Tools'},
	{name:'Grammar Checker', slug:'grammar-checker.html', category:'Text Tools'},
	{name:'Text-to-Speech', slug:'text-to-speech.html', category:'Text Tools'},
	{name:'Speech-to-Text', slug:'speech-to-text.html', category:'Text Tools'},
	{name:'URL Encoder & Decoder', slug:'url-encoder-decoder.html', category:'Text Tools'},
	{name:'Fancy Text Generator', slug:'fancy-text-generator.html', category:'Text Tools'},
	{name:'Random Text Generator', slug:'random-text-generator.html', category:'Text Tools'},
	// Developer Tools
	{name:'JSON Formatter', slug:'json-formatter.html', category:'Developer Tools'},
	{name:'HTML to Markdown Converter', slug:'html-to-markdown.html', category:'Developer Tools'},
	{name:'CSS Minifier', slug:'css-minifier.html', category:'Developer Tools'},
	{name:'JavaScript Minifier', slug:'js-minifier.html', category:'Developer Tools'},
	{name:'SQL Formatter', slug:'sql-formatter.html', category:'Developer Tools'},
	{name:'.htaccess Redirect Generator', slug:'htaccess-redirect-generator.html', category:'Developer Tools'},
	{name:'Markdown to HTML Converter', slug:'markdown-to-html.html', category:'Developer Tools'},
	{name:'Color Code Picker', slug:'color-code-picker.html', category:'Developer Tools'},
	{name:'Base64 Encoder & Decoder', slug:'base64-encoder-decoder.html', category:'Developer Tools'},
	{name:'IP Address Lookup', slug:'ip-lookup.html', category:'Developer Tools'},
	// Calculators
	{name:'Percentage Calculator', slug:'percentage-calculator.html', category:'Calculators'},
	{name:'Age Calculator', slug:'age-calculator.html', category:'Calculators'},
	{name:'BMI Calculator', slug:'bmi-calculator.html', category:'Calculators'},
	{name:'Loan EMI Calculator', slug:'loan-emi-calculator.html', category:'Calculators'},
	{name:'Scientific Calculator', slug:'scientific-calculator.html', category:'Calculators'},
	{name:'Discount Calculator', slug:'discount-calculator.html', category:'Calculators'},
	{name:'Currency Converter', slug:'currency-converter.html', category:'Calculators'},
	{name:'Time Zone Converter', slug:'time-zone-converter.html', category:'Calculators'},
	{name:'Binary to Decimal Converter', slug:'binary-to-decimal.html', category:'Calculators'},
	{name:'Tip Calculator', slug:'tip-calculator.html', category:'Calculators'},
	// Unit Converters
	{name:'Length Converter', slug:'length-converter.html', category:'Unit Converters'},
	{name:'Weight Converter', slug:'weight-converter.html', category:'Unit Converters'},
	{name:'Speed Converter', slug:'speed-converter.html', category:'Unit Converters'},
	{name:'Temperature Converter', slug:'temperature-converter.html', category:'Unit Converters'},
	{name:'Volume Converter', slug:'volume-converter.html', category:'Unit Converters'},
	{name:'Data Storage Converter', slug:'data-storage-converter.html', category:'Unit Converters'},
	{name:'Energy Converter', slug:'energy-converter.html', category:'Unit Converters'},
	{name:'Pressure Converter', slug:'pressure-converter.html', category:'Unit Converters'},
	{name:'Fuel Efficiency Converter', slug:'fuel-efficiency-converter.html', category:'Unit Converters'},
	{name:'Angle Converter', slug:'angle-converter.html', category:'Unit Converters'},
	// Security
	{name:'MD5 Hash Generator', slug:'md5-hash-generator.html', category:'Security'},
	{name:'SHA256 Hash Generator', slug:'sha256-hash-generator.html', category:'Security'},
	{name:'Password Generator', slug:'password-generator.html', category:'Security'},
	{name:'Random String Generator', slug:'random-string-generator.html', category:'Security'},
	{name:'URL Shortener', slug:'url-shortener.html', category:'Security'},
	{name:'IP Geolocation Finder', slug:'ip-geolocation.html', category:'Security'},
	{name:'SSL Certificate Checker', slug:'ssl-checker.html', category:'Security'},
	{name:'Whois Lookup', slug:'whois-lookup.html', category:'Security'},
	{name:'HTTP Headers Checker', slug:'http-headers-checker.html', category:'Security'},
	{name:'Privacy Policy Generator', slug:'privacy-policy-generator.html', category:'Security'},
	// Social Media
	{name:'YouTube Thumbnail Downloader', slug:'youtube-thumbnail-downloader.html', category:'Social Media'},
	{name:'Instagram Photo Downloader', slug:'instagram-photo-downloader.html', category:'Social Media'},
	{name:'Twitter Video Downloader', slug:'twitter-video-downloader.html', category:'Social Media'},
	{name:'Facebook Video Downloader', slug:'facebook-video-downloader.html', category:'Social Media'},
	{name:'TikTok Video Downloader', slug:'tiktok-video-downloader.html', category:'Social Media'},
	{name:'YouTube Tags Extractor', slug:'youtube-tags-extractor.html', category:'Social Media'},
	{name:'Hashtag Generator', slug:'hashtag-generator.html', category:'Social Media'},
	{name:'Social Media Post Generator', slug:'social-post-generator.html', category:'Social Media'},
	{name:'Emoji Keyboard', slug:'emoji-keyboard.html', category:'Social Media'},
	{name:'Twitter Character Counter', slug:'twitter-character-counter.html', category:'Social Media'},
	// Misc
	{name:'Barcode Generator', slug:'barcode-generator.html', category:'Misc'},
	{name:'Meme Generator', slug:'meme-generator.html', category:'Misc'},
	{name:'Resume Builder', slug:'resume-builder.html', category:'Misc'},
	{name:'Invoice Generator', slug:'invoice-generator.html', category:'Misc'},
	{name:'Business Name Generator', slug:'business-name-generator.html', category:'Misc'},
	{name:'Lottery Number Generator', slug:'lottery-number-generator.html', category:'Misc'},
	{name:'Flip a Coin Simulator', slug:'flip-a-coin.html', category:'Misc'},
	{name:'Random Number Generator', slug:'random-number-generator.html', category:'Misc'},
	{name:'Dice Roller Simulator', slug:'dice-roller.html', category:'Misc'},
	{name:'Internet Speed Test', slug:'internet-speed-test.html', category:'Misc'},
	{name:'Daily Planner Creator', slug:'daily-planner.html', category:'Misc'},
	{name:'Wedding Invitation Generator', slug:'wedding-invitation-generator.html', category:'Misc'},
	{name:'Story Plot Generator', slug:'story-plot-generator.html', category:'Misc'},
	{name:'E-book Creator', slug:'ebook-creator.html', category:'Misc'},
	{name:'AI Chatbot Demo', slug:'ai-chatbot-demo.html', category:'Misc'},
	{name:'IP Address Tracker', slug:'ip-address-tracker.html', category:'Misc'},
	{name:'Fake Address Generator', slug:'fake-address-generator.html', category:'Misc'},
	{name:'Calculator for Electric Bills', slug:'electric-bill-calculator.html', category:'Misc'},
	{name:'Leap Year Checker', slug:'leap-year-checker.html', category:'Misc'},
	{name:'Name to Numerology Calculator', slug:'name-numerology.html', category:'Misc'}
];

const CATEGORY_ORDER = [
	'Image Tools','SEO Tools','Text Tools','Developer Tools','Calculators','Unit Converters','Security','Social Media','Misc'
];

function renderTools(){
	const mount = document.getElementById('tool-grid');
	if(!mount) return;
	// group by category
	const byCat = new Map();
	for(const tool of TOOL_CATALOG){
		if(!byCat.has(tool.category)) byCat.set(tool.category, []);
		byCat.get(tool.category).push(tool);
	}
	let html = '';
	for(const cat of CATEGORY_ORDER){
		const list = byCat.get(cat) || [];
		const anchor = cat.toLowerCase().replace(/\s+/g,'-');
		html += `<section id="${anchor}" class="mb-24"><div class="d-flex align-items-baseline justify-content-between mb-2"><h3 class="section-title m-0">${cat}</h3><span class="chip">${list.length}</span></div><div class="grid grid-cols-4 grid-cols-2">`;
		for(const t of list){
			html += `<a class="tool-card" data-name="${t.name.toLowerCase()}" data-category="${t.category.toLowerCase()}" href="${t.slug}"><div class="tool-title">${t.name}</div><div class="tool-category">${t.category}</div></a>`;
		}
		html += `</div></section>`;
		// ad slot after each section
		html += `<div class="ad-slot mt-12">Ad space</div>`;
	}
	mount.innerHTML = html;
}

function setupSearch(){
	const input = document.getElementById('globalSearch');
	if(!input) return;
	const handler = () => {
		const q = input.value.trim().toLowerCase();
		const cards = document.querySelectorAll('.tool-card');
		cards.forEach(card => {
			const text = card.dataset.name + ' ' + card.dataset.category;
			card.style.display = text.includes(q) ? '' : 'none';
		});
	};
	input.addEventListener('input', handler);
}


