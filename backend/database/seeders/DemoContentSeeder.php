<?php

namespace Database\Seeders;

use App\Models\AdCampaign;
use App\Models\Advertisement;
use App\Models\Advertiser;
use App\Models\Category;
use App\Models\Continent;
use App\Models\Country;
use App\Models\FeaturedItem;
use App\Models\Media;
use App\Models\MediaAttachment;
use App\Models\Place;
use App\Models\Story;
use App\Models\Tag;
use App\Models\User;
use App\Models\Video;
use Illuminate\Database\Seeder;

class DemoContentSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::first();

        // 1. Categories
        $catTravel = Category::create(['name' => 'Travel', 'slug' => 'travel', 'type' => 'general']);
        $catHistory = Category::create(['name' => 'History & Culture', 'slug' => 'history-culture', 'type' => 'story']);
        $catNature = Category::create(['name' => 'Nature & Wildlife', 'slug' => 'nature-wildlife', 'type' => 'general']);
        $catFood = Category::create(['name' => 'Food & Gastronomy', 'slug' => 'food-gastronomy', 'type' => 'story']);
        $catDocumentary = Category::create(['name' => 'Documentary', 'slug' => 'documentary', 'type' => 'video']);

        // 2. Tags
        $tagUnesco = Tag::create(['name' => 'UNESCO Heritage', 'slug' => 'unesco-heritage']);
        $tagAdriatic = Tag::create(['name' => 'Adriatic Coast', 'slug' => 'adriatic-coast']);
        $tagAncient = Tag::create(['name' => 'Ancient Architecture', 'slug' => 'ancient-architecture']);
        $tagIslands = Tag::create(['name' => 'Islands', 'slug' => 'islands']);
        $tagMountains = Tag::create(['name' => 'Alpine & Mountains', 'slug' => 'alpine-mountains']);

        // 3. Media Items (Curated High-Res Unsplash Editorial Photography)
        $mediaEuropeHero = Media::create([
            'filename' => 'europe-hero.jpg',
            'original_filename' => 'europe-landscape.jpg',
            'disk' => 'local',
            'path' => 'media/europe-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=2000&q=85',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 1240500,
            'width' => 2000,
            'height' => 1333,
            'alt_text' => 'European ancient architecture and scenic landscape',
            'credit' => 'Unsplash / Dan Novac',
            'license' => 'Unsplash License',
        ]);

        $mediaAfricaHero = Media::create([
            'filename' => 'africa-hero.jpg',
            'original_filename' => 'africa-landscape.jpg',
            'disk' => 'local',
            'path' => 'media/africa-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=85',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 1400200,
            'width' => 2000,
            'height' => 1333,
            'alt_text' => 'Majestic African wilderness and plains beneath Mount Kilimanjaro',
            'credit' => 'Unsplash / Damian Patkowski',
            'license' => 'Unsplash License',
        ]);

        $mediaAsiaHero = Media::create([
            'filename' => 'asia-hero.jpg',
            'original_filename' => 'asia-landscape.jpg',
            'disk' => 'local',
            'path' => 'media/asia-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=2000&q=85',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 1100300,
            'width' => 2000,
            'height' => 1333,
            'alt_text' => 'Historic golden temples and serene gardens in Asia',
            'credit' => 'Unsplash / Sorasak',
            'license' => 'Unsplash License',
        ]);

        $mediaCroatiaHero = Media::create([
            'filename' => 'croatia-hero.jpg',
            'original_filename' => 'croatia-dubrovnik-adriatic.jpg',
            'disk' => 'local',
            'path' => 'media/croatia-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=2000&q=85',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 1650300,
            'width' => 2000,
            'height' => 1333,
            'alt_text' => 'Turquoise waters of the Adriatic Sea meeting Croatian terracotta rooftops',
            'credit' => 'Unsplash / Spencer Davis',
            'license' => 'Unsplash License',
        ]);

        $mediaDubrovnikHero = Media::create([
            'filename' => 'dubrovnik-hero.jpg',
            'original_filename' => 'dubrovnik-old-town-walls.jpg',
            'disk' => 'local',
            'path' => 'media/dubrovnik-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=2000&q=85',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 1820400,
            'width' => 2000,
            'height' => 1333,
            'alt_text' => 'Ancient fortified medieval stone walls of Dubrovnik overlooking the blue sea',
            'credit' => 'Unsplash / Ivan Ivankovic',
            'license' => 'Unsplash License',
        ]);

        $mediaSplitHero = Media::create([
            'filename' => 'split-hero.jpg',
            'original_filename' => 'split-diocletian-palace.jpg',
            'disk' => 'local',
            'path' => 'media/split-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=2000&q=85',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 1320000,
            'width' => 2000,
            'height' => 1333,
            'alt_text' => 'Historic coastal promenade and Roman Diocletian Palace in Split',
            'credit' => 'Unsplash / Huyen Nguyen',
            'license' => 'Unsplash License',
        ]);

        $mediaHvarHero = Media::create([
            'filename' => 'hvar-hero.jpg',
            'original_filename' => 'hvar-island-harbor.jpg',
            'disk' => 'local',
            'path' => 'media/hvar-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?auto=format&fit=crop&w=2000&q=85',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 1450000,
            'width' => 2000,
            'height' => 1333,
            'alt_text' => 'Sunlit harbor of Hvar Island with stone architecture and pine trees',
            'credit' => 'Unsplash / Tomislav Jakupec',
            'license' => 'Unsplash License',
        ]);

        $mediaPlitviceHero = Media::create([
            'filename' => 'plitvice-hero.jpg',
            'original_filename' => 'plitvice-lakes-waterfalls.jpg',
            'disk' => 'local',
            'path' => 'media/plitvice-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1555990538-1e42721867c2?auto=format&fit=crop&w=2000&q=85',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 1950000,
            'width' => 2000,
            'height' => 1333,
            'alt_text' => 'Cascading turquoise waterfalls and emerald lakes of Plitvice National Park',
            'credit' => 'Unsplash / Mike Swigunski',
            'license' => 'Unsplash License',
        ]);

        $mediaJapanHero = Media::create([
            'filename' => 'japan-hero.jpg',
            'original_filename' => 'japan-kyoto-pagoda.jpg',
            'disk' => 'local',
            'path' => 'media/japan-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=2000&q=85',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 1520000,
            'width' => 2000,
            'height' => 1333,
            'alt_text' => 'Golden Pavilion in Kyoto surrounded by winter pine trees and reflection pond',
            'credit' => 'Unsplash / Su San Lee',
            'license' => 'Unsplash License',
        ]);

        $mediaSwitzerlandHero = Media::create([
            'filename' => 'switzerland-hero.jpg',
            'original_filename' => 'switzerland-matterhorn.jpg',
            'disk' => 'local',
            'path' => 'media/switzerland-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=2000&q=85',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 1740000,
            'width' => 2000,
            'height' => 1333,
            'alt_text' => 'Matterhorn peak glowing in alpine sunrise over Riffelsee lake',
            'credit' => 'Unsplash / Joshua Earle',
            'license' => 'Unsplash License',
        ]);

        $mediaEgyptHero = Media::create([
            'filename' => 'egypt-hero.jpg',
            'original_filename' => 'egypt-pyramids.jpg',
            'disk' => 'local',
            'path' => 'media/egypt-hero.jpg',
            'url' => 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=2000&q=85',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 1430000,
            'width' => 2000,
            'height' => 1333,
            'alt_text' => 'Timeless Great Pyramids of Giza rising from the golden desert sands',
            'credit' => 'Unsplash / Simon Berger',
            'license' => 'Unsplash License',
        ]);

        $mediaAdCreativeDesktop = Media::create([
            'filename' => 'ad-lumix-camera.jpg',
            'original_filename' => 'lumix-travel-camera.jpg',
            'disk' => 'local',
            'path' => 'media/ad-lumix-camera.jpg',
            'url' => 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
            'mime_type' => 'image/jpeg',
            'extension' => 'jpg',
            'size' => 450000,
            'width' => 1200,
            'height' => 300,
            'alt_text' => 'LUMIX S Series - Capture the world in cinematic 4K detail',
            'credit' => 'Sponsor',
        ]);

        // 4. Continents
        $europe = Continent::create([
            'name' => 'Europe',
            'slug' => 'europe',
            'short_description' => 'A continent shaped by thousands of years of epic history, dramatic coastlines, and timeless cultural heritage.',
            'description' => 'From the sun-drenched stone fortresses of the Adriatic to the soaring peaks of the Alps and the ancient olive groves of the Mediterranean, Europe is a tapestry of living history.',
            'hero_media_id' => $mediaEuropeHero->id,
            'latitude' => 54.5260,
            'longitude' => 15.2551,
            'is_featured' => true,
            'status' => 'published',
            'meta_title' => 'Explore Europe | Curated Travel Encyclopedia & Guides — ALBATROSS',
            'meta_description' => 'Discover Europe’s most captivating destinations through cinematic photography, cultural histories, maps, and travel films.',
        ]);

        $africa = Continent::create([
            'name' => 'Africa',
            'slug' => 'africa',
            'short_description' => 'The cradle of humankind, vast wild savannas, ancient empires, and breathtaking untamed wilderness.',
            'description' => 'Africa offers unparalleled natural wonders, ancient archaeological treasures in Egypt and Ethiopia, and vibrant cultures across 54 sovereign nations.',
            'hero_media_id' => $mediaAfricaHero->id,
            'latitude' => -8.7832,
            'longitude' => 34.5085,
            'is_featured' => true,
            'status' => 'published',
            'meta_title' => 'Explore Africa | Travel Documentary & Guides — ALBATROSS',
            'meta_description' => 'Immerse yourself in the story of Africa with curated travel guides, documentaries, and photography.',
        ]);

        $asia = Continent::create([
            'name' => 'Asia',
            'slug' => 'asia',
            'short_description' => 'Ancient spiritual traditions, neon-lit megacities, pristine mountain ranges, and rich culinary legacies.',
            'description' => 'The world’s largest and most diverse continent, spanning from the snow-capped Himalayas to the tropical archipelagos of Southeast Asia.',
            'hero_media_id' => $mediaAsiaHero->id,
            'latitude' => 34.0479,
            'longitude' => 100.6197,
            'is_featured' => true,
            'status' => 'published',
            'meta_title' => 'Explore Asia | Travel Guides & Stories — ALBATROSS',
            'meta_description' => 'Discover the wonders of Asia from historic Kyoto temples to the Silk Road with ALBATROSS.',
        ]);

        $northAmerica = Continent::create([
            'name' => 'North America',
            'slug' => 'north-america',
            'short_description' => 'Vast national parks, towering mountain chains, cultural capitals, and dramatic coastlines.',
            'hero_media_id' => $mediaEuropeHero->id,
            'latitude' => 54.5260,
            'longitude' => -105.2551,
            'is_featured' => false,
            'status' => 'published',
        ]);

        $southAmerica = Continent::create([
            'name' => 'South America',
            'slug' => 'south-america',
            'short_description' => 'The Amazon rainforest, the high Andes, ancient Incan ruins, and vibrant musical cultures.',
            'hero_media_id' => $mediaEuropeHero->id,
            'latitude' => -8.7832,
            'longitude' => -55.4915,
            'is_featured' => true,
            'status' => 'published',
        ]);

        $oceania = Continent::create([
            'name' => 'Oceania',
            'slug' => 'oceania',
            'short_description' => 'Remote South Pacific archipelagos, the Great Barrier Reef, and ancient indigenous heritage.',
            'hero_media_id' => $mediaEuropeHero->id,
            'latitude' => -25.2744,
            'longitude' => 133.7751,
            'is_featured' => false,
            'status' => 'published',
        ]);

        $antarctica = Continent::create([
            'name' => 'Antarctica',
            'slug' => 'antarctica',
            'short_description' => 'The great frozen frontier at the bottom of the world — an untouched wilderness of ice and wildlife.',
            'hero_media_id' => $mediaEuropeHero->id,
            'latitude' => -82.8628,
            'longitude' => 135.0000,
            'is_featured' => false,
            'status' => 'published',
        ]);

        // 5. Featured Country: Croatia (Complete Rich Experience)
        $croatia = Country::create([
            'continent_id' => $europe->id,
            'name' => 'Croatia',
            'slug' => 'croatia',
            'short_description' => 'Where the crystal-clear Adriatic Sea meets fortified Roman palaces, terracotta-roofed coastal towns, and cascading emerald waterfalls.',
            'description' => 'Croatia sits at the crossroads of Central Europe and the Mediterranean. With over a thousand islands, crystal-clear turquoise waters, and ancient stone cities built by Greeks, Romans, and Venetians, it is one of the world’s most cinematic travel destinations.',
            'capital' => 'Zagreb',
            'population' => 4036355,
            'languages' => ['Croatian'],
            'currency' => 'Euro',
            'currency_code' => 'EUR',
            'area_km2' => 56594,
            'history' => '<h3>An Adriatic Crossroads of Empires</h3><p>Croatia’s coastline has been inhabited since prehistoric times. In the 3rd century BC, Illyrian tribes contested Greek colonizers, who established trading outposts along the islands. The Roman Empire transformed the region into the province of Illyricum, culminating in Emperor Diocletian constructing his monumental retirement palace in Split in 305 AD.</p><p>During the Middle Ages, the maritime Republic of Ragusa (modern Dubrovnik) rose as an independent naval superpower and center of diplomacy and literature, maintaining sovereignty between the Venetian Empire and the Ottoman Turks for over four centuries.</p>',
            'culture' => '<h3>Living Mediterranean Traditions</h3><p>Croatian culture is defined by the centuries-old tradition of <em>fjaka</em> — the art of slowing down, savoring the present, and enjoying coffee on sunlit stone piazzas. From traditional <strong>klapa</strong> a cappella singing echoing through stone archways to ancient lace-making on Pag island and lively summer cultural festivals within Roman amphitheatres, Croatian cultural identity is fiercely preserved.</p>',
            'food' => '<h3>Coastal Seafood & Continental Flavors</h3><p>The Dalmatian coast champions ultra-fresh seafood grilled simply with local extra virgin olive oil, garlic, and rosemary. Must-try culinary experiences include:</p><ul><li><strong>Peka:</strong> Slow-cooked veal, lamb, or octopus with potatoes under a heavy cast-iron bell buried in glowing embers.</li><li><strong>Black Risotto (Crni Rižot):</strong> Made with cuttlefish ink, garlic, and white wine.</li><li><strong>Paški Sir:</strong> Renowned sheep milk cheese aged with sea salt from the island of Pag.</li><li><strong>Plavac Mali:</strong> Full-bodied indigenous red wine cultivated on steep seaside cliffs.</li></ul>',
            'climate' => 'Mediterranean along the coast with hot, dry summers (28–32°C) and mild winters (8–12°C). The interior has a continental climate with warm summers and cold, snowy winters.',
            'best_time_to_visit' => '<strong>May to June</strong> and <strong>September to October</strong> offer the ideal balance of warm Adriatic swimming temperatures, golden sunshine, and fewer crowds than July–August.',
            'travel_info' => 'Croatia is part of the European Union and the Schengen Area. Currency is the Euro (EUR). Credit cards are widely accepted, though cash is handy on smaller island ferries and farmers’ markets.',
            'latitude' => 45.1000,
            'longitude' => 15.2000,
            'hero_media_id' => $mediaCroatiaHero->id,
            'is_featured' => true,
            'status' => 'published',
            'meta_title' => 'Croatia Travel Guide | The Adriatic Coast, Dubrovnik & Culture — ALBATROSS',
            'meta_description' => 'Discover Croatia with our deep editorial guide: Dubrovnik walls, Dalmatian food, Roman history, island exploration, and travel documentaries.',
        ]);

        $croatia->tags()->attach([$tagUnesco->id, $tagAdriatic->id, $tagAncient->id, $tagIslands->id]);

        // Supporting Countries
        $japan = Country::create([
            'continent_id' => $asia->id,
            'name' => 'Japan',
            'slug' => 'japan',
            'short_description' => 'A captivating balance of hyper-modern innovation, tranquil Zen temples, and ancient imperial traditions.',
            'description' => 'From the neon avenues of Tokyo to the bamboo groves of Kyoto and snow-covered peaks of Hokkaido, Japan offers an unmatched sensory experience.',
            'capital' => 'Tokyo',
            'population' => 125120000,
            'languages' => ['Japanese'],
            'currency' => 'Japanese Yen',
            'currency_code' => 'JPY',
            'area_km2' => 377975,
            'latitude' => 36.2048,
            'longitude' => 138.2529,
            'hero_media_id' => $mediaJapanHero->id,
            'is_featured' => true,
            'status' => 'published',
        ]);

        $switzerland = Country::create([
            'continent_id' => $europe->id,
            'name' => 'Switzerland',
            'slug' => 'switzerland',
            'short_description' => 'Pristine alpine lakes, towering glacial peaks, world-renowned train journeys, and picturesque mountain villages.',
            'capital' => 'Bern',
            'population' => 8703000,
            'languages' => ['German', 'French', 'Italian', 'Romansh'],
            'currency' => 'Swiss Franc',
            'currency_code' => 'CHF',
            'area_km2' => 41285,
            'latitude' => 46.8182,
            'longitude' => 8.2275,
            'hero_media_id' => $mediaSwitzerlandHero->id,
            'is_featured' => true,
            'status' => 'published',
        ]);

        $egypt = Country::create([
            'continent_id' => $africa->id,
            'name' => 'Egypt',
            'slug' => 'egypt',
            'short_description' => 'Five thousand years of monumental human civilization along the majestic lifeline of the Nile River.',
            'capital' => 'Cairo',
            'population' => 109300000,
            'languages' => ['Arabic'],
            'currency' => 'Egyptian Pound',
            'currency_code' => 'EGP',
            'area_km2' => 1010408,
            'latitude' => 26.8206,
            'longitude' => 30.8025,
            'hero_media_id' => $mediaEgyptHero->id,
            'is_featured' => true,
            'status' => 'published',
        ]);

        // 6. Featured Place: Dubrovnik (Complete Deep Guide)
        $dubrovnik = Place::create([
            'country_id' => $croatia->id,
            'name' => 'Dubrovnik',
            'slug' => 'dubrovnik',
            'short_description' => 'The Pearl of the Adriatic — a fairytale fortress city surrounded by 2 kilometers of unbroken medieval stone walls.',
            'description' => 'Clinging to a rocky limestone promontory surrounded by the glittering turquoise Adriatic Sea, Dubrovnik is one of the best-preserved medieval fortified cities in the world. Stepping through the 16th-century Pile Gate onto the polished marble stones of the Stradun is like entering an intact renaissance universe.',
            'history' => '<p>Founded in the 7th century as <em>Laus</em> by Greek-Roman refugees, Dubrovnik evolved into the sovereign <strong>Republic of Ragusa</strong>. By the 15th century, Ragusa possessed one of the world’s most formidable merchant fleets, rivaling Venice across the Mediterranean.</p><p>Ragusa was renowned for its progressive governance: it abolished slavery in 1416 (four centuries before other European powers), established the world’s oldest functioning pharmacy in 1317 at the Franciscan Monastery, and operated a state quarantine hospital (Lazarettos) in 1377.</p>',
            'why_visit' => '<p>Walk the ramparts of intact 16th-century stone fortifications suspended high above crashing sea waves. Lose yourself in labyrinthine cobblestone stairways lined with bougainvillea, swim in crystal-clear azure waters off the rocky base of the cliffs, and dine on fresh Adriatic catch inside ancient stone courtyards.</p>',
            'what_to_see' => '<ul><li><strong>City Walls (Gradske Zidine):</strong> An uninterrupted 1,940-meter walk providing 360-degree panoramas of terracotta roofs and open sea.</li><li><strong>The Stradun (Placa):</strong> The grand 300-meter limestone main thoroughfare polished to a mirror shine by centuries of footsteps.</li><li><strong>Fort Lovrijenac:</strong> The dramatic standalone sea fortress known as "Dubrovnik’s Gibraltar", rising 37 meters above the waves.</li><li><strong>Franciscan Monastery:</strong> Home to Europe’s third-oldest operating pharmacy (founded 1317) and an exquisite Gothic-Renaissance cloister.</li><li><strong>Lokrum Island:</strong> A lush forested nature reserve with peacocks and saltwater lagoon just a 15-minute boat ride from the Old Port.</li></ul>',
            'best_time_to_visit' => 'May, June, and September are magical. The morning light on the stone walls between 7:30 AM and 9:00 AM is unparalleled for photography before day visitors arrive.',
            'things_to_experience' => '<ul><li>Climb Mount Srđ via the cable car at sunset for an unforgettable aerial vista of the walled city bathed in amber light.</li><li>Kayak around the towering seaside base of Fort Lovrijenac at dawn.</li><li>Take an espresso at a cliffside "hole in the wall" bar overlooking the sea.</li></ul>',
            'culture' => 'Dubrovnik hosts the prestigious <strong>Dubrovnik Summer Festival</strong> annually in July and August, transforming historic fortress courtyards and open-air squares into stages for Shakespearean drama, opera, and classical concerts.',
            'food' => 'Sample <em>Šporki Makaruli</em> (traditional beef macaroni once served to Dubrovnik nobility) and sweet <em>Rozata</em> (a fragrant rose-liqueur infused caramel custard).',
            'travel_info' => 'Dubrovnik Airport (DBV) is located 20 km south in Čilipi. Regular shuttle buses connect the airport to the Old Town Pile Gate in approximately 30 minutes.',
            'latitude' => 42.6507,
            'longitude' => 18.0944,
            'hero_media_id' => $mediaDubrovnikHero->id,
            'is_featured' => true,
            'sort_order' => 1,
            'status' => 'published',
            'meta_title' => 'Dubrovnik Guide | City Walls, History, Beaches & Maps — ALBATROSS',
            'meta_description' => 'Explore Dubrovnik, Croatia’s Pearl of the Adriatic. Complete destination guide with medieval history, things to see, maps, and travel photography.',
        ]);

        $dubrovnik->tags()->attach([$tagUnesco->id, $tagAdriatic->id, $tagAncient->id]);

        // Place Gallery
        MediaAttachment::create([
            'media_id' => $mediaDubrovnikHero->id,
            'attachable_id' => $dubrovnik->id,
            'attachable_type' => Place::class,
            'collection' => 'gallery',
            'sort_order' => 1,
        ]);
        MediaAttachment::create([
            'media_id' => $mediaCroatiaHero->id,
            'attachable_id' => $dubrovnik->id,
            'attachable_type' => Place::class,
            'collection' => 'gallery',
            'sort_order' => 2,
        ]);

        // Supporting Places
        $split = Place::create([
            'country_id' => $croatia->id,
            'name' => 'Split',
            'slug' => 'split',
            'short_description' => 'A vibrant coastal city built directly inside the living 1,700-year-old palace of Roman Emperor Diocletian.',
            'hero_media_id' => $mediaSplitHero->id,
            'latitude' => 43.5081,
            'longitude' => 16.4402,
            'is_featured' => true,
            'sort_order' => 2,
            'status' => 'published',
        ]);

        $hvar = Place::create([
            'country_id' => $croatia->id,
            'name' => 'Hvar',
            'slug' => 'hvar',
            'short_description' => 'A sun-drenched Adriatic island of lavender fields, Venetian Gothic palaces, and secluded pine-fringed coves.',
            'hero_media_id' => $mediaHvarHero->id,
            'latitude' => 43.1729,
            'longitude' => 16.4411,
            'is_featured' => true,
            'sort_order' => 3,
            'status' => 'published',
        ]);

        $plitvice = Place::create([
            'country_id' => $croatia->id,
            'name' => 'Plitvice Lakes',
            'slug' => 'plitvice-lakes',
            'short_description' => 'Sixteen interconnected cascading turquoise lakes connected by wooden boardwalks through pristine primeval forest.',
            'hero_media_id' => $mediaPlitviceHero->id,
            'latitude' => 44.8654,
            'longitude' => 15.5820,
            'is_featured' => true,
            'sort_order' => 4,
            'status' => 'published',
        ]);

        // 7. Editorial Stories
        $storyDubrovnik = Story::create([
            'title' => 'Walking the Stone Sentinel: The Untold Story of Dubrovnik’s City Walls',
            'slug' => 'walking-the-stone-sentinel-dubrovnik-city-walls',
            'excerpt' => 'How a small seafaring republic constructed two kilometers of unbroken stone defenses that protected freedom, arts, and diplomacy for five centuries.',
            'content' => '<p>At sunrise in Dubrovnik, before the summer heat settles over the Adriatic, the ancient limestone of the city walls glows with a gentle honey-colored warmth. Walking along the narrow parapet between the Minčeta Tower and the sea gate, you are looking not merely at stone masonry, but at the physical architecture of survival.</p><h2>The Republic That Defied Empires</h2><p>For centuries, the Republic of Ragusa occupied a precarious geographical sliver between the maritime might of Venice and the inland dominion of the Ottoman Empire. Rather than submitting, Ragusa’s senate invested its maritime wealth into state-of-the-art fortifications designed by Renaissance masters including Michelozzo of Florence and Juraj Dalmatinac.</p><p>The walls, up to 25 meters high and six meters thick on the landward side, were reinforced with round fortresses, bastions, and a sophisticated chain boom that sealed the harbor each night against hostile galleys.</p><blockquote>"Liberty cannot be sold for all the gold in the world." — Inscription on Fort Lovrijenac</blockquote><h2>A Modern Explorer’s Guide</h2><p>To experience the walls at their most poetic, begin your ascent at the Ploče Gate entrance exactly at 8:00 AM. As you round the seaside bastions, the view drops sheer into cobalt-blue deep water where local swimmers dive from rocky outcroppings below the Buža cliff bars.</p>',
            'continent_id' => $europe->id,
            'country_id' => $croatia->id,
            'place_id' => $dubrovnik->id,
            'hero_media_id' => $mediaDubrovnikHero->id,
            'author_id' => $admin?->id,
            'category_id' => $catHistory->id,
            'read_time_minutes' => 6,
            'is_featured' => true,
            'status' => 'published',
            'published_at' => now()->subDays(5),
            'meta_title' => 'The Untold Story of Dubrovnik’s City Walls — ALBATROSS',
            'meta_description' => 'A cinematic editorial journey through the history, defense, and architecture of Dubrovnik’s world-famous medieval stone fortifications.',
        ]);
        $storyDubrovnik->tags()->attach([$tagUnesco->id, $tagAncient->id]);

        $storyCroatiaFood = Story::create([
            'title' => 'Salt, Fire, and Stone: The Culinary Soul of the Dalmatian Coast',
            'slug' => 'culinary-soul-of-dalmatian-coast-croatia',
            'excerpt' => 'From glowing embers of the peka bell to olive oils pressed on island hillsides, exploring Croatia’s timeless culinary alchemy.',
            'content' => '<p>True Dalmatian cooking requires very few ingredients: sea salt harvested from the shallows of Ston, cold-pressed olive oil from trees that were saplings when Venice ruled the seas, wild rosemary gathered from the hills, and fresh fish hauled from the Adriatic hours before dinner.</p><h2>The Ritual of the Peka</h2><p>Peka is not simply a dish; it is an afternoon ritual. In a rustic <em>konoba</em> (tavern), hardwood embers are built high in an open hearth. Marinated lamb, veal, or whole Adriatic octopus is placed with potatoes in a shallow pan, covered with a heavy bell-shaped iron lid (the <em>čripnja</em>), and buried under glowing hot coals for two hours.</p><p>The result is meat so tender it falls apart with a spoon, and potatoes that have caramelized in rich natural juices — a flavor that has sustained seafaring families for centuries.</p>',
            'continent_id' => $europe->id,
            'country_id' => $croatia->id,
            'hero_media_id' => $mediaCroatiaHero->id,
            'author_id' => $admin?->id,
            'category_id' => $catFood->id,
            'read_time_minutes' => 5,
            'is_featured' => true,
            'status' => 'published',
            'published_at' => now()->subDays(2),
        ]);
        $storyCroatiaFood->tags()->attach([$tagAdriatic->id]);

        // 8. Curated Travel Videos (Legitimate YouTube Embeds)
        Video::create([
            'title' => 'Croatia in 4K: The Adriatic Coast, Dubrovnik & National Parks',
            'slug' => 'croatia-in-4k-travel-film',
            'youtube_video_id' => 'lM02vNMRXFU',
            'description' => 'A breathtaking cinematic 4K exploration of Croatia’s historic coastlines, island archipelagos, and cascading turquoise waterfalls.',
            'creator' => 'Beautiful Destinations',
            'duration_seconds' => 345,
            'thumbnail_url' => 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
            'continent_id' => $europe->id,
            'country_id' => $croatia->id,
            'place_id' => $dubrovnik->id,
            'category_id' => $catDocumentary->id,
            'is_featured' => true,
            'status' => 'published',
            'published_at' => now()->subDays(10),
        ]);

        Video::create([
            'title' => 'Dubrovnik: The Ancient Pearl of the Adriatic Walking Tour',
            'slug' => 'dubrovnik-pearl-of-the-adriatic-film',
            'youtube_video_id' => 'k3_vwatDo3s',
            'description' => 'An immersive documentary tour inside the UNESCO World Heritage stone walls of Old Town Dubrovnik.',
            'creator' => 'Expedition Earth',
            'duration_seconds' => 480,
            'thumbnail_url' => 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
            'continent_id' => $europe->id,
            'country_id' => $croatia->id,
            'place_id' => $dubrovnik->id,
            'category_id' => $catDocumentary->id,
            'is_featured' => true,
            'status' => 'published',
            'published_at' => now()->subDays(7),
        ]);

        // 9. Advertising System Sample
        $advertiser = Advertiser::create([
            'name' => 'LUMIX / Panasonic Imaging',
            'contact_name' => 'Sarah Jensen',
            'email' => 'partnerships@lumix.global',
            'website' => 'https://www.panasonic.com/lumix',
            'notes' => 'Travel & Documentary Camera Partnership Campaign',
        ]);

        $campaign = AdCampaign::create([
            'advertiser_id' => $advertiser->id,
            'name' => 'Capture The World — Spring 2026',
            'budget' => 5000.00,
            'starts_at' => now()->subDays(30),
            'ends_at' => now()->addDays(90),
            'status' => 'active',
        ]);

        Advertisement::create([
            'campaign_id' => $campaign->id,
            'name' => 'LUMIX S5 II — Cinematic Travel Camera',
            'placement' => 'landing_top',
            'desktop_media_id' => $mediaAdCreativeDesktop->id,
            'mobile_media_id' => $mediaAdCreativeDesktop->id,
            'destination_url' => 'https://www.panasonic.com/lumix',
            'alt_text' => 'Capture every detail of your journey with LUMIX S Series 4K Cameras',
            'starts_at' => now()->subDays(30),
            'ends_at' => now()->addDays(90),
            'status' => 'active',
        ]);

        Advertisement::create([
            'campaign_id' => $campaign->id,
            'name' => 'LUMIX S5 II — Story Sidebar',
            'placement' => 'story_middle',
            'desktop_media_id' => $mediaAdCreativeDesktop->id,
            'mobile_media_id' => $mediaAdCreativeDesktop->id,
            'destination_url' => 'https://www.panasonic.com/lumix',
            'alt_text' => 'LUMIX S Series - The ultimate companion for documentary creators',
            'starts_at' => now()->subDays(30),
            'ends_at' => now()->addDays(90),
            'status' => 'active',
        ]);

        // 10. Featured Items for Homepage
        FeaturedItem::create([
            'placement' => 'homepage_hero',
            'featurable_id' => $croatia->id,
            'featurable_type' => Country::class,
            'sort_order' => 1,
            'active' => true,
        ]);

        FeaturedItem::create([
            'placement' => 'homepage_destinations',
            'featurable_id' => $dubrovnik->id,
            'featurable_type' => Place::class,
            'sort_order' => 1,
            'active' => true,
        ]);

        FeaturedItem::create([
            'placement' => 'homepage_destinations',
            'featurable_id' => $japan->id,
            'featurable_type' => Country::class,
            'sort_order' => 2,
            'active' => true,
        ]);

        FeaturedItem::create([
            'placement' => 'homepage_destinations',
            'featurable_id' => $switzerland->id,
            'featurable_type' => Country::class,
            'sort_order' => 3,
            'active' => true,
        ]);
    }
}
