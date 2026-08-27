<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Continent;
use App\Models\Country;
use App\Models\Media;
use App\Models\Place;
use App\Models\Story;
use App\Models\User;
use App\Models\Video;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class EgyptSeeder extends Seeder
{
    public function run(): void
    {
        $africa = Continent::firstOrCreate(
            ['slug' => 'africa'],
            [
                'name' => 'Africa',
                'short_description' => 'The cradle of human civilization, renowned for extraordinary archaeological antiquity, wildlife sanctuaries, and vibrant living traditions.',
                'status' => 'published',
                'is_featured' => true,
                'latitude' => 1.6586,
                'longitude' => 16.5388,
            ]
        );

        $admin = User::first();

        // 1. Create Media Items for Egypt & its Places
        $mediaHero = Media::create([
            'filename' => 'egypt-giza-pyramids-hero.jpg',
            'disk' => 'local',
            'path' => 'media/egypt-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=2000&auto=format&fit=crop&q=85',
            'alt_text' => 'The Great Pyramids of Giza at golden hour against desert dunes',
            'credit' => 'Omar Elsharawy / Unsplash',
            'mime_type' => 'image/jpeg',
            'size' => 450000,
        ]);

        $mediaCairo = Media::create([
            'filename' => 'cairo-historic-khan-khalili.jpg',
            'disk' => 'local',
            'path' => 'media/cairo.jpg',
            'url' => 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=1200&auto=format&fit=crop&q=85',
            'alt_text' => 'Historic Islamic Cairo and lantern stalls in Khan el-Khalili',
            'credit' => 'Alex Azabache / Unsplash',
            'mime_type' => 'image/jpeg',
            'size' => 400000,
        ]);

        $mediaLuxor = Media::create([
            'filename' => 'luxor-karnak-temple-pillars.jpg',
            'disk' => 'local',
            'path' => 'media/luxor.jpg',
            'url' => 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=1200&auto=format&fit=crop&q=85',
            'alt_text' => 'The monumental hypostyle hall of Karnak Temple in Luxor',
            'credit' => 'Jeremy Zero / Unsplash',
            'mime_type' => 'image/jpeg',
            'size' => 460000,
        ]);

        $mediaAswan = Media::create([
            'filename' => 'aswan-philae-nile-felucca.jpg',
            'disk' => 'local',
            'path' => 'media/aswan.jpg',
            'url' => 'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=1200&auto=format&fit=crop&q=85',
            'alt_text' => 'Traditional wooden feluccas sailing on the Nile in Aswan',
            'credit' => 'Simon Berger / Unsplash',
            'mime_type' => 'image/jpeg',
            'size' => 410000,
        ]);

        $mediaAlexandria = Media::create([
            'filename' => 'alexandria-qaitbay-corniche.jpg',
            'disk' => 'local',
            'path' => 'media/alexandria.jpg',
            'url' => 'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?w=1200&auto=format&fit=crop&q=85',
            'alt_text' => 'Citadel of Qaitbay overlooking the Mediterranean in Alexandria',
            'credit' => 'Hossam M. Omar / Unsplash',
            'mime_type' => 'image/jpeg',
            'size' => 380000,
        ]);

        $mediaSiwa = Media::create([
            'filename' => 'siwa-oasis-salt-lakes.jpg',
            'disk' => 'local',
            'path' => 'media/siwa.jpg',
            'url' => 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=1200&auto=format&fit=crop&q=85',
            'alt_text' => 'Crystal turquoise salt pools in the heart of Siwa Oasis',
            'credit' => 'Mo Ismail / Unsplash',
            'mime_type' => 'image/jpeg',
            'size' => 390000,
        ]);

        $mediaDahab = Media::create([
            'filename' => 'dahab-red-sea-sinai.jpg',
            'disk' => 'local',
            'path' => 'media/dahab.jpg',
            'url' => 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&auto=format&fit=crop&q=85',
            'alt_text' => 'The crystal waters and coral reefs of Dahab, South Sinai',
            'credit' => 'David Clode / Unsplash',
            'mime_type' => 'image/jpeg',
            'size' => 430000,
        ]);

        // 2. Create or Update Egypt Country
        $egypt = Country::updateOrCreate(
            ['slug' => 'egypt'],
            [
                'continent_id' => $africa->id,
                'name' => 'Egypt',
                'hero_media_id' => $mediaHero->id,
                'short_description' => 'A monumental kingdom where seven millennia of recorded antiquity intersect with the fertile lifeblood of the Nile and the azure waters of the Red Sea.',
                'description' => '<p>Egypt is a realm of supreme historical gravity. Stretching from the turquoise waters of the Mediterranean down the fertile ribbon of the Nile into the golden expanses of the Sahara, it is home to one of humankind’s earliest and most enduring civilizations.</p><p>Beyond the timeless stone silhouettes of Giza and the monumental tombs of Luxor, modern Egypt vibrates with cosmopolitan energy—from the medieval alleyways of Islamic Cairo to the Bohemian coastal enclaves of the Red Sea.</p>',
                'history' => '<p>Emerging around 3100 BCE under the unification of King Menes (Narmer), ancient Egypt developed complex mathematical systems, monumental masonry, hieroglyphic literature, and an intricate spiritual cosmology centered upon the afterlife.</p><p>Subsequent centuries brought the architectural marvels of the Old, Middle, and New Kingdoms—giving rise to Hatshepsut, Ramesses II, and Tutankhamun. Egypt absorbed Greek influence under the Ptolemies, became the breadbasket of the Roman Empire, flourished as a world center of Islamic scholarship under the Fatimids and Mamluks, and emerged as the cultural capital of the Arab world in modern times.</p>',
                'culture' => '<p>Egyptian culture is characterized by legendary hospitality, an expressive musical tradition, celebrated cinema, and deep social solidarity. Coffeehouse culture—where locals gather over fresh mint tea, Turkish coffee, and spirited games of backgammon (tawla)—remains the quintessential heartbeat of neighborhood life.</p>',
                'food' => '<p>Egyptian gastronomy is rooted in the fertile agriculture of the Nile Valley, rich in fragrant legumes, fresh herbs, aromatic garlic, and warm flatbread (aish baladi):</p><ul><li><strong>Koshari:</strong> The national street dish—a hearty medley of rice, brown lentils, macaroni, chickpeas, topped with spiced tomato vinegar sauce and crispy fried onions.</li><li><strong>Ful Mudammas:</strong> Slow-simmered fava beans dressed with extra virgin olive oil, cumin, lemon, and chopped parsley.</li><li><strong>Ta\'ameya:</strong> Egyptian falafel crafted exclusively from crushed fava beans and fresh herbs, fried to a light, crispy emerald green.</li><li><strong>Om Ali:</strong> A decadent warm baked dessert of flaked pastry, sweet milk, toasted pistachios, raisins, and coconut flakes.</li></ul>',
                'climate' => 'Arid desert climate with hot, sunny summers and pleasantly mild winters. The Mediterranean coast enjoys maritime moderation, while Upper Egypt experiences dry, warm winters.',
                'best_time_to_visit' => '<p><strong>October to April:</strong> The optimal window for travel. Temperatures are comfortable across Cairo, Luxor, and Aswan, making exploration of outdoor archaeological sites exceptionally pleasant.</p>',
                'travel_info' => '<p><strong>Entry Visas:</strong> Most international travelers can obtain a 30-day e-Visa online or visa-on-arrival at major international airports.</p><p><strong>Currency:</strong> Egyptian Pound (EGP). Credit cards are accepted in hotels and major restaurants, though carrying cash for markets and local tips (baksheesh) is recommended.</p><p><strong>Internal Transit:</strong> Domestic flights, modern sleeper trains along the Nile corridor, and licensed ride-hailing services (Uber/Careem) in Cairo and Alexandria make transit seamless.</p>',
                'capital' => 'Cairo',
                'currency' => 'Egyptian Pound',
                'currency_code' => 'EGP',
                'languages' => ['Arabic', 'English'],
                'population' => 109300000,
                'area_km2' => 1002450,
                'latitude' => 26.8206,
                'longitude' => 30.8025,
                'status' => 'published',
                'is_featured' => true,
                'meta_title' => 'Egypt — Complete Travel & Cultural Chronicle',
                'meta_description' => 'Comprehensive editorial guide to Egypt: Giza Pyramids, Luxor temples, Aswan, Cairo, Alexandria, gastronomy, and cultural heritage.',
            ]
        );

        // 3. Create Places in Egypt
        $places = [
            [
                'name' => 'Cairo',
                'slug' => 'cairo',
                'media_id' => $mediaCairo->id,
                'short_description' => 'The City of a Thousand Minarets—a sprawling metropolis where millennium-old medieval architecture meets modern cultural vitality.',
                'description' => '<p>Cairo is the beating cultural heart of the Arab world. Along the eastern banks of the Nile, dense medieval quarters of minarets, domes, and bustling souks neighbor sleek riverside promenades and world-class museums.</p>',
                'why_visit' => '<p>To experience the astonishing contrast between the ancient Pyramids of Giza on the desert periphery and the vibrant, sensory-rich streets of historic Islamic Cairo.</p>',
                'what_to_see' => '<p>The Giza Plateau, the Grand Egyptian Museum (GEM), Khan el-Khalili Bazaar, the Citadel of Saladin, and the historic Coptic Quarter.</p>',
                'best_time_to_visit' => '<p>November through March, when daytime temperatures are mild and pleasant for walking tours.</p>',
                'food' => '<p>Indulge in authentic Koshari at Abou Tarek, freshly baked aish baladi flatbread, and fresh mango juice in Zamalek.</p>',
                'travel_info' => '<p>Use Uber for effortless city transit. Allow at least 3 full days to experience both ancient and Islamic Cairo.</p>',
                'latitude' => 30.0444,
                'longitude' => 31.2357,
                'sort_order' => 1,
            ],
            [
                'name' => 'Luxor',
                'slug' => 'luxor',
                'media_id' => $mediaLuxor->id,
                'short_description' => 'The world\'s greatest open-air museum, centered around the monumental temples of ancient Thebes and the royal crypts of Pharaohs.',
                'description' => '<p>Built upon the ancient capital of Thebes, Luxor holds an unmatched concentration of monumental architecture. The East Bank hosts the living sanctuaries of Karnak and Luxor Temple, while the West Bank safeguards the subterranean tombs of the Valley of the Kings.</p>',
                'why_visit' => '<p>Nowhere else on Earth can one walk through intact hypostyle halls of 134 towering stone columns and gaze upon vibrant 3,000-year-old tomb frescoes.</p>',
                'what_to_see' => '<p>Karnak Temple Complex, Valley of the Kings (including Tutankhamun and Seti I), Mortuary Temple of Hatshepsut, and hot air ballooning at dawn.</p>',
                'best_time_to_visit' => '<p>December to February for temperate desert days.</p>',
                'food' => '<p>Sample Upper Egyptian delicacies like sun-baked bread (aish shamsi) and spiced roast pigeon.</p>',
                'travel_info' => '<p>Hire a licensed Egyptologist guide for West Bank visits to fully decode the intricate hieroglyphic narratives.</p>',
                'latitude' => 25.6872,
                'longitude' => 32.6396,
                'sort_order' => 2,
            ],
            [
                'name' => 'Aswan & Abu Simbel',
                'slug' => 'aswan',
                'media_id' => $mediaAswan->id,
                'short_description' => 'The tranquil southern gateway of the Nile, celebrated for golden granite isles, Nubian culture, and the colossal rock temples of Ramesses II.',
                'description' => '<p>In Aswan, the Nile flows at its most picturesque, navigating golden sand dunes, polished black granite boulders, and emerald islands dotted with traditional feluccas.</p>',
                'why_visit' => '<p>To experience the serene pace of southern Egypt, explore colorful Nubian villages, and take a pilgrimage south to the rock-cut masterpiece of Abu Simbel.</p>',
                'what_to_see' => '<p>Philae Temple of Isis, Abu Simbel Sun Temples, Elephantine Island, the Unfinished Obelisk, and sunset felucca sailing.</p>',
                'best_time_to_visit' => '<p>November to March.</p>',
                'food' => '<p>Traditional Nubian tajines of okra, Nile fish, and freshly brewed hibiscus (karkadeh) tea.</p>',
                'travel_info' => '<p>Aswan is the classic start or terminus for luxury Nile river cruises between Luxor and southern Egypt.</p>',
                'latitude' => 24.0889,
                'longitude' => 32.8998,
                'sort_order' => 3,
            ],
            [
                'name' => 'Alexandria',
                'slug' => 'alexandria',
                'media_id' => $mediaAlexandria->id,
                'short_description' => 'The Pearl of the Mediterranean—a historic coastal metropolis steeped in Greco-Roman legacy, literary romance, and sea-breeze charm.',
                'description' => '<p>Founded by Alexander the Great in 331 BCE, Alexandria was the intellectual beacon of the ancient Mediterranean. Today, it remains an elegant coastal sanctuary with Mediterranean architecture, vintage cafes, and fresh seafood.</p>',
                'why_visit' => '<p>To experience Egypt\'s Mediterranean soul, explore the futuristic Bibliotheca Alexandrina, and taste exquisite grilled seafood along the seaside Corniche.</p>',
                'what_to_see' => '<p>Bibliotheca Alexandrina, Citadel of Qaitbay, Catacombs of Kom El Shoqafa, and Montaza Palace Gardens.</p>',
                'best_time_to_visit' => '<p>Spring (April-May) and Autumn (September-October) offer ideal sea breezes.</p>',
                'food' => '<p>Mediterranean seafood feasts: grilled sea bass, calamari, spiced shrimp tajines, and creamy Alexandrian liver sandwiches.</p>',
                'travel_info' => '<p>Only a 2.5-hour comfortable express train ride north from Cairo.</p>',
                'latitude' => 31.2001,
                'longitude' => 29.9187,
                'sort_order' => 4,
            ],
            [
                'name' => 'Siwa Oasis',
                'slug' => 'siwa-oasis',
                'media_id' => $mediaSiwa->id,
                'short_description' => 'A remote Saharan paradise of date palms, turquoise salt lakes, mud-brick fortresses, and ancient oracle sanctuaries.',
                'description' => '<p>Tucked deep within Egypt\'s Western Desert near the Libyan border, Siwa is an isolated cultural jewel. Famed for its Berber (Amazigh) heritage, natural sulfur springs, and tranquil date palm groves, it is an otherworldly retreat.</p>',
                'why_visit' => '<p>To float effortlessly in hyper-saline turquoise pools, explore the mud-brick labyrinth of Shali Fortress, and experience desert stillness under millions of stars.</p>',
                'what_to_see' => '<p>The Salt Lakes, Shali Fortress, Temple of the Oracle (where Alexander was declared son of Amun), Cleopatra’s Spring, and the Great Sand Sea dunes.</p>',
                'best_time_to_visit' => '<p>October to April.</p>',
                'food' => '<p>Siwan date jams, olive oil, slow-roasted mountain lamb cooked in sand ovens (Mandi), and lemongrass tea.</p>',
                'travel_info' => '<p>Best reached via private 4x4 or overland transport from Cairo or Alexandria.</p>',
                'latitude' => 29.2032,
                'longitude' => 25.5195,
                'sort_order' => 5,
            ],
            [
                'name' => 'Dahab & South Sinai',
                'slug' => 'dahab',
                'media_id' => $mediaDahab->id,
                'short_description' => 'A bohemian coastal haven on the Red Sea, renowned for world-class scuba diving, rugged desert canyons, and Bedouin hospitality.',
                'description' => '<p>Situated on the southeast coast of the Sinai Peninsula, Dahab pairs laid-back bohemian seaside living with dramatic granite mountains plunging into turquoise waters.</p>',
                'why_visit' => '<p>World-class marine life at the Blue Hole and Canyon reefs, sunrise pilgrimages up Mount Sinai, and candlelit dinners in Bedouin desert valleys.</p>',
                'what_to_see' => '<p>The Blue Hole, Ras Abu Galum, Mount Sinai, St. Catherine’s Monastery (the world\'s oldest continuously inhabited monastery), and the Colored Canyon.</p>',
                'best_time_to_visit' => '<p>March to May and September to November.</p>',
                'food' => '<p>Fresh Red Sea grilled calamari, Bedouin bread (farrash), and aromatic sage tea.</p>',
                'travel_info' => '<p>Fly into Sharm El Sheikh Airport (SSH) followed by a scenic 1-hour coastal drive to Dahab.</p>',
                'latitude' => 28.5097,
                'longitude' => 34.5136,
                'sort_order' => 6,
            ],
        ];

        foreach ($places as $pData) {
            Place::updateOrCreate(
                ['slug' => $pData['slug']],
                [
                    'country_id' => $egypt->id,
                    'name' => $pData['name'],
                    'hero_media_id' => $pData['media_id'],
                    'short_description' => $pData['short_description'],
                    'description' => $pData['description'],
                    'why_visit' => $pData['why_visit'],
                    'what_to_see' => $pData['what_to_see'],
                    'best_time_to_visit' => $pData['best_time_to_visit'],
                    'food' => $pData['food'],
                    'travel_info' => $pData['travel_info'],
                    'latitude' => $pData['latitude'],
                    'longitude' => $pData['longitude'],
                    'sort_order' => $pData['sort_order'],
                    'status' => 'published',
                    'is_featured' => true,
                    'meta_title' => "{$pData['name']}, Egypt — Travel & Cultural Guide",
                    'meta_description' => $pData['short_description'],
                ]
            );
        }

        // 4. Create Editorial Stories for Egypt
        $catCulture = Category::firstOrCreate(['slug' => 'culture'], ['name' => 'Culture & History', 'type' => 'story']);
        $catCulinary = Category::firstOrCreate(['slug' => 'culinary'], ['name' => 'Culinary Traditions', 'type' => 'story']);
        $catArch = Category::firstOrCreate(['slug' => 'architecture'], ['name' => 'Architecture', 'type' => 'story']);

        $cairoPlace = Place::where('slug', 'cairo')->first();
        $luxorPlace = Place::where('slug', 'luxor')->first();

        Story::updateOrCreate(
            ['slug' => 'the-golden-pharaohs-of-luxor-whispers-from-the-valley-of-the-kings'],
            [
                'author_id' => $admin->id,
                'category_id' => $catCulture->id,
                'country_id' => $egypt->id,
                'continent_id' => $africa->id,
                'place_id' => $luxorPlace?->id,
                'hero_media_id' => $mediaLuxor->id,
                'title' => 'The Golden Pharaohs of Luxor: Whispers from the Valley of the Kings',
                'excerpt' => 'Descending into the subterranean limestone crypts of Thebes, where vivid ochre and lapis lazuli frescoes have outlasted three millennia of Saharan silence.',
                'content' => '<p>Beneath the sun-scorched limestone cliffs of the Theban Hills, a silent necropolis conceals one of humanity’s most astonishing artistic legacies. The Valley of the Kings was chosen by New Kingdom pharaohs for its natural pyramid-shaped mountain peak, al-Qurn, ensuring eternal rest under a sacred geological sentinel.</p><h2>The Architecture of Eternity</h2><p>Unlike the monumental Old Kingdom pyramids that announced themselves to the horizon, the royal tombs of Luxor were carved secretly deep into the mountain bedrock. Descending through long, inclined corridors, one enters an underground universe where walls are covered floor to ceiling with the Book of the Dead and the Amduat—the sacred texts that guided the pharaoh’s soul through the twelve hours of darkness.</p><blockquote>"To step into the burial chamber of Seti I is to witness colors so vivid they seem painted this morning: vibrant yellow ochre, carbon black, and crushed Egyptian blue that have defied thirty centuries of time."</blockquote><p>The craftsmanship of Deir el-Medina—the ancient village of artists, stonemasons, and scribes who built these crypts—remains one of antiquity’s greatest triumphs. Here, history is not an abstract concept; it is an intimate encounter with the people who built eternity.</p>',
                'read_time_minutes' => 7,
                'status' => 'published',
                'is_featured' => true,
                'published_at' => now()->subDays(3),
                'meta_title' => 'The Golden Pharaohs of Luxor — ALBATROSS Journal',
                'meta_description' => 'A deep chronicle exploring the underground royal tombs and artistry of the Valley of the Kings in Luxor, Egypt.',
            ]
        );

        Story::updateOrCreate(
            ['slug' => 'cumin-mint-and-ancient-grain-inside-cairos-oldest-spice-markets'],
            [
                'author_id' => $admin->id,
                'category_id' => $catCulinary->id,
                'country_id' => $egypt->id,
                'continent_id' => $africa->id,
                'place_id' => $cairoPlace?->id,
                'hero_media_id' => $mediaCairo->id,
                'title' => 'Cumin, Mint, and Ancient Grain: Inside Cairo’s Oldest Spice Markets',
                'excerpt' => 'From medieval spice cellars to simmering cauldrons of Koshari, a sensory journey through the living gastronomic traditions of Islamic Cairo.',
                'content' => '<p>The scent of crushed coriander, wild mountain cumin, and dried hibiscus flowers drifts through the stone archways of Khan el-Khalili, just as it has since the 14th century. Here in the historic heart of Cairo, gastronomy is an unbroken dialogue with antiquity.</p><h2>The Ritual of Aish Baladi</h2><p>In Egyptian Arabic, the word for bread—<em>aish</em>—literally translates to "life." Baked in blisteringly hot clay ovens and inflated into puffed, whole-wheat rounds dusted with wheat bran, fresh bread is the foundational utensil of every Egyptian table.</p><p>Paired with slow-simmered fava beans (<em>ful</em>), fragrant garlic tahini, and emerald-green falafel (<em>ta\'ameya</em>), a morning meal in Cairo is an ancient ritual perfected across millennia.</p>',
                'read_time_minutes' => 5,
                'status' => 'published',
                'is_featured' => true,
                'published_at' => now()->subDays(6),
                'meta_title' => 'Cairo Spice Markets & Culinary Lore — ALBATROSS Journal',
                'meta_description' => 'An editorial food chronicle exploring the spice souks, street dishes, and culinary heritage of Cairo.',
            ]
        );

        // 5. Create Videos for Egypt
        Video::updateOrCreate(
            ['slug' => 'egypt-in-4k-the-nile-pyramids-and-ancient-temples'],
            [
                'category_id' => $catCulture->id,
                'country_id' => $egypt->id,
                'continent_id' => $africa->id,
                'place_id' => $cairoPlace?->id,
                'title' => 'Egypt in 4K: The Nile, Giza Pyramids & Ancient Temples',
                'youtube_video_id' => '2kL5Uf3xZis',
                'creator' => 'Heritage Cinema Expeditions',
                'duration_seconds' => 380,
                'thumbnail_url' => 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=1200&auto=format&fit=crop&q=85',
                'description' => 'A cinematic 4K journey exploring the monumental pyramids of Giza, sailing traditional feluccas down the Nile, and soaring above the ancient temples of Upper Egypt.',
                'status' => 'published',
                'is_featured' => true,
                'published_at' => now()->subDays(4),
            ]
        );

        Video::updateOrCreate(
            ['slug' => 'the-mysteries-of-karnak-and-luxor-temple-at-sunset'],
            [
                'category_id' => $catArch->id,
                'country_id' => $egypt->id,
                'continent_id' => $africa->id,
                'place_id' => $luxorPlace?->id,
                'title' => 'The Mysteries of Karnak and Luxor Temple at Sunset',
                'youtube_video_id' => 'U3y7L5E8Gg8',
                'creator' => 'Architectural Chronicles',
                'duration_seconds' => 420,
                'thumbnail_url' => 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=1200&auto=format&fit=crop&q=85',
                'description' => 'Dramatic golden hour cinematography capturing the towering stone columns and sacred avenues of sphinxes across ancient Thebes.',
                'status' => 'published',
                'is_featured' => true,
                'published_at' => now()->subDays(8),
            ]
        );
    }
}
