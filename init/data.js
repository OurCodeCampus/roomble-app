const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description:
      "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: {
      filename: "wanderlust_dev/antonio-araujo-7YBhszMWnkA-unsplash_dbzcev",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392574/antonio-araujo-7YBhszMWnkA-unsplash_dbzcev.jpg",
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
  },
  {
    title: "Modern Loft in Downtown",
    description:
      "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
    image: {
      filename: "wanderlust_dev/agatha-depine-furOLSUMz0Q-unsplash_djrbka",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392576/agatha-depine-furOLSUMz0Q-unsplash_djrbka.jpg",
    },
    price: 1200,
    location: "New York City",
    country: "United States",
  },
  {
    title: "Mountain Retreat",
    description:
      "Unplug and unwind in this peaceful mountain cabin. Surrounded by nature, it's a perfect place to recharge.",
    image: {
      filename:
        "wanderlust_dev/photorealistic-wooden-house-with-timber-structure_idrnry",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392592/photorealistic-wooden-house-with-timber-structure_idrnry.jpg",
    },
    price: 1000,
    location: "Aspen",
    country: "United States",
  },
  {
    title: "Historic Villa in Tuscany",
    description:
      "Experience the charm of Tuscany in this beautifully restored villa. Explore the rolling hills and vineyards.",
    image: {
      filename: "wanderlust_dev/datingscout-bg5Z4xKnzzU-unsplash_zmpt0o",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392586/datingscout-bg5Z4xKnzzU-unsplash_zmpt0o.jpg",
    },
    price: 2500,
    location: "Florence",
    country: "Italy",
  },
  {
    title: "Secluded Treehouse Getaway",
    description:
      "Live among the treetops in this unique treehouse retreat. A true nature lover's paradise.",
    image: {
      filename: "wanderlust_dev/joseph-corl-2hQ03_Kj3fs-unsplash_flkp1h",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392582/joseph-corl-2hQ03_Kj3fs-unsplash_flkp1h.jpg",
    },
    price: 800,
    location: "Portland",
    country: "United States",
  },
  {
    title: "Beachfront Paradise",
    description:
      "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
    image: {
      filename: "wanderlust_dev/viraag-Avll70ZHMBM-unsplash_lfycot",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392542/viraag-Avll70ZHMBM-unsplash_lfycot.jpg",
    },
    price: 2000,
    location: "Cancun",
    country: "Mexico",
  },
  {
    title: "Rustic Cabin by the Lake",
    description:
      "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
    image: {
      filename: "wanderlust_dev/fioren-wiryanata-yfaX5UzpTSg-unsplash_qtg1mh",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392514/fioren-wiryanata-yfaX5UzpTSg-unsplash_qtg1mh.jpg",
    },
    price: 900,
    location: "Lake Tahoe",
    country: "United States",
  },
  {
    title: "Luxury Penthouse with City Views",
    description:
      "Indulge in luxury living with panoramic city views from this stunning penthouse apartment.",
    image: {
      filename: "wanderlust_dev/istockphoto-658817942-612x612_qh5myo",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392506/istockphoto-658817942-612x612_qh5myo.jpg",
    },
    price: 3500,
    location: "Los Angeles",
    country: "United States",
  },
  {
    title: "Ski-In/Ski-Out Chalet",
    description:
      "Hit the slopes right from your doorstep in this ski-in/ski-out chalet in the Swiss Alps.",
    image: {
      filename: "wanderlust_dev/istockphoto-471179277-612x612_vlemqo",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392500/istockphoto-471179277-612x612_vlemqo.jpg",
    },
    price: 3000,
    location: "Verbier",
    country: "Switzerland",
  },
  {
    title: "Safari Lodge in the Serengeti",
    description:
      "Experience the thrill of the wild in a comfortable safari lodge. Witness the Great Migration up close.",
    image: {
      filename: "wanderlust_dev/istockphoto-606228366-612x612_dzwnvp",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392498/istockphoto-606228366-612x612_dzwnvp.jpg",
    },
    price: 4000,
    location: "Serengeti National Park",
    country: "Tanzania",
  },
  {
    title: "Historic Canal House",
    description:
      "Stay in a piece of history in this beautifully preserved canal house in Amsterdam's iconic district.",
    image: {
      filename: "wanderlust_dev/istockphoto-504586313-612x612_ajfsor",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392492/istockphoto-504586313-612x612_ajfsor.jpg",
    },
    price: 1800,
    location: "Amsterdam",
    country: "Netherlands",
  },
  {
    title: "Private Island Retreat",
    description:
      "Have an entire island to yourself for a truly exclusive and unforgettable vacation experience.",
    image: {
      filename: "wanderlust_dev/istockphoto-1168768138-612x612_mvcxk6",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392487/istockphoto-1168768138-612x612_mvcxk6.jpg",
    },
    price: 10000,
    location: "Fiji",
    country: "Fiji",
  },
  {
    title: "Charming Cottage in the Cotswolds",
    description:
      "Escape to the picturesque Cotswolds in this quaint and charming cottage with a thatched roof.",
    image: {
      filename: "wanderlust_dev/istockphoto-1197804015-612x612_vawh4n",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392486/istockphoto-1197804015-612x612_vawh4n.jpg",
    },
    price: 1200,
    location: "Cotswolds",
    country: "United Kingdom",
  },
  {
    title: "Historic Brownstone in Boston",
    description:
      "Step back in time in this elegant historic brownstone located in the heart of Boston.",
    image: {
      filename: "wanderlust_dev/istockphoto-506598655-612x612_lgckyz",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392482/istockphoto-506598655-612x612_lgckyz.jpg",
    },
    price: 2200,
    location: "Boston",
    country: "United States",
  },
  {
    title: "Beachfront Bungalow in Bali",
    description:
      "Relax on the sandy shores of Bali in this beautiful beachfront bungalow with a private pool.",
    image: {
      filename: "wanderlust_dev/istockphoto-157743632-612x612_d3nnyx",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392481/istockphoto-157743632-612x612_d3nnyx.jpg",
    },
    price: 1800,
    location: "Bali",
    country: "Indonesia",
  },
  {
    title: "Mountain View Cabin in Banff",
    description:
      "Enjoy breathtaking mountain views from this cozy cabin in the Canadian Rockies.",
    image: {
      filename: "wanderlust_dev/istockphoto-153006184-612x612_whu7np",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392479/istockphoto-153006184-612x612_whu7np.jpg",
    },
    price: 1500,
    location: "Banff",
    country: "Canada",
  },
  {
    title: "Art Deco Apartment in Miami",
    description:
      "Step into the glamour of the 1920s in this stylish Art Deco apartment in South Beach.",
    image: {
      filename: "wanderlust_dev/istockphoto-185066014-612x612_agreg4",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392477/istockphoto-185066014-612x612_agreg4.jpg",
    },
    price: 1600,
    location: "Miami",
    country: "United States",
  },
  {
    title: "Tropical Villa in Phuket",
    description:
      "Escape to a tropical paradise in this luxurious villa with a private infinity pool in Phuket.",
    image: {
      filename: "wanderlust_dev/istockphoto-1369191123-612x612_dalfqn",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392476/istockphoto-1369191123-612x612_dalfqn.jpg",
    },
    price: 3000,
    location: "Phuket",
    country: "Thailand",
  },
  {
    title: "Historic Castle in Scotland",
    description:
      "Live like royalty in this historic castle in the Scottish Highlands. Explore the rugged beauty of the area.",
    image: {
      filename: "wanderlust_dev/istockphoto-1287491095-612x612_k3jsjl",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392472/istockphoto-1287491095-612x612_k3jsjl.jpg",
    },
    price: 4000,
    location: "Scottish Highlands",
    country: "United Kingdom",
  },
  {
    title: "Desert Oasis in Dubai",
    description:
      "Experience luxury in the middle of the desert in this opulent oasis in Dubai with a private pool.",
    image: {
      filename: "wanderlust_dev/robbie-duncan-L61Ekz4oTt4-unsplash_milddk",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392540/robbie-duncan-L61Ekz4oTt4-unsplash_milddk.jpg",
    },
    price: 5000,
    location: "Dubai",
    country: "United Arab Emirates",
  },
  {
    title: "Rustic Log Cabin in Montana",
    description:
      "Unplug and unwind in this cozy log cabin surrounded by the natural beauty of Montana.",
    image: {
      filename: "wanderlust_dev/istockphoto-1357449922-612x612_jsn1dg",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392469/istockphoto-1357449922-612x612_jsn1dg.jpg",
    },
    price: 1100,
    location: "Montana",
    country: "United States",
  },
  {
    title: "Beachfront Villa in Greece",
    description:
      "Enjoy the crystal-clear waters of the Mediterranean in this beautiful beachfront villa on a Greek island.",
    image: {
      filename: "wanderlust_dev/istockphoto-1221931863-612x612_lkyhbw",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392468/istockphoto-1221931863-612x612_lkyhbw.jpg",
    },
    price: 2500,
    location: "Mykonos",
    country: "Greece",
  },
  {
    title: "Eco-Friendly Treehouse Retreat",
    description:
      "Stay in an eco-friendly treehouse nestled in the forest. It's the perfect escape for nature lovers.",
    image: {
      filename: "wanderlust_dev/istockphoto-1357449922-612x612_jsn1dg",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392469/istockphoto-1357449922-612x612_jsn1dg.jpg",
    },
    price: 750,
    location: "Costa Rica",
    country: "Costa Rica",
  },
  {
    title: "Historic Cottage in Charleston",
    description:
      "Experience the charm of historic Charleston in this beautifully restored cottage with a private garden.",
    image: {
      filename: "wanderlust_dev/istockphoto-951114128-612x612_hftwxe",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392465/istockphoto-951114128-612x612_hftwxe.jpg",
    },
    price: 1600,
    location: "Charleston",
    country: "United States",
  },
  {
    title: "Modern Apartment in Tokyo",
    description:
      "Explore the vibrant city of Tokyo from this modern and centrally located apartment.",
    image: {
      filename: "wanderlust_dev/istockphoto-117261841-612x612_vkmtra",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392463/istockphoto-117261841-612x612_vkmtra.jpg",
    },
    price: 2000,
    location: "Tokyo",
    country: "Japan",
  },
  {
    title: "Lakefront Cabin in New Hampshire",
    description:
      "Spend your days by the lake in this cozy cabin in the scenic White Mountains of New Hampshire.",
    image: {
      filename: "wanderlust_dev/istockphoto-1219026785-612x612_uxboum",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392461/istockphoto-1219026785-612x612_uxboum.jpg",
    },
    price: 1200,
    location: "New Hampshire",
    country: "United States",
  },
  {
    title: "Luxury Villa in the Maldives",
    description:
      "Indulge in luxury in this overwater villa in the Maldives with stunning views of the Indian Ocean.",
    image: {
      filename: "wanderlust_dev/istockphoto-662230824-612x612_ec8aai",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392453/istockphoto-662230824-612x612_ec8aai.jpg",
    },
    price: 6000,
    location: "Maldives",
    country: "Maldives",
  },
  {
    title: "Ski Chalet in Aspen",
    description:
      "Hit the slopes in style with this luxurious ski chalet in the world-famous Aspen ski resort.",
    image: {
      filename: "wanderlust_dev/istockphoto-1441310236-612x612_lcx0fe",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392452/istockphoto-1441310236-612x612_lcx0fe.jpg",
    },
    price: 4000,
    location: "Aspen",
    country: "United States",
  },
  {
    title: "Secluded Beach House in Costa Rica",
    description:
      "Escape to a secluded beach house on the Pacific coast of Costa Rica. Surf, relax, and unwind.",
    image: {
      filename: "wanderlust_dev/istockphoto-530249351-612x612_vvavfj",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392450/istockphoto-530249351-612x612_vvavfj.jpg",
    },
    price: 1800,
    location: "Costa Rica",
    country: "Costa Rica",
  },
  {
    title: "Bodhgaya Temple",
    description:
      "Bodhgaya is famous for buddhism.And Gaya is land of knowledge and enlighntment.",
    image: {
      filename: "wanderlust_dev/istockphoto-152148357-612x612_r9i610",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392450/istockphoto-152148357-612x612_r9i610.jpg",
    },
    price: 10000,
    location: "Gaya Bihar",
    country: "India",
  },
  {
    title: "Gupta Dham",
    description:
      "Gupta Dham, also known as Gupteshwar Mahadev, is a revered natural cave temple dedicated to Lord Shiva, located in the Kaimur range of Rohtas district, Bihar. The cave is renowned for a unique lime-stone rock formation resembling a Shivling, known as Gupteshwar Mahadev.",
    image: {
      filename: "wanderlust_dev/istockphoto-2178817963-612x612_ylnlnm",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392450/istockphoto-2178817963-612x612_ylnlnm.jpg",
    },
    price: 2300,
    location: "Sasaram Bihar",
    country: "India",
  },
  {
    title: "Veer Kunwar Singh Murti",
    description:
      "Yeh kila 1857 ke Kranti ke veer yodha, Veer Kunwar Singh ka ghar tha. Aaj yeh ek museum mein badal gaya hai, jahan unke jeevan aur kranti se jude vastuon ka sangrah hai.",
    image: {
      filename: "wanderlust_dev/istockphoto-1418025941-612x612_ics7l3",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756392450/istockphoto-1418025941-612x612_ics7l3.jpg",
    },
    price: 1000,
    location: "Arrah (Bihar)",
    country: "India",
  },
  {
    title: "India Gate",
    description:
      "ndia Gate ek war memorial (युद्ध स्मारक) hai jo New Delhi ke Rajpath par sthit hai. Yeh 42 meter uncha sandstone arch hai jo ek bade gateway ki tarah dikhta hai.",
    image: {
      filename: "wanderlust_dev/wlqzsinkp1kghy5f5ysm",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756386635/wanderlust_dev/wlqzsinkp1kghy5f5ysm.jpg",
    },
    price: 10000,
    location: "Delhi",
    country: "India",
  },
  {
    title: "Mahaveer Mandir Patna",
    description:
      "Ye Patna Junction Railway Station ke main gate ke saamne hi hai (exit karte hi dikhta hai).",
    image: {
      filename: "wanderlust_dev/th17mrn1cawgxnbpbq3d",
      url: "https://res.cloudinary.com/dk3drl0bv/image/upload/v1756387752/wanderlust_dev/th17mrn1cawgxnbpbq3d.png",
    },
    price: 1000,
    location: "Patna (Bihar)",
    country: "India",
  },
]

module.exports = { data: sampleListings }
