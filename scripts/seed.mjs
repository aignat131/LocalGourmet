/**
 * Seed script for Firestore menu items.
 *
 * Usage:
 *   1. Make sure your firebase.js config has real credentials
 *   2. Temporarily set Firestore rules to allow writes
 *   3. Run: node scripts/seed.mjs
 *   4. Lock Firestore rules back to read-only
 */

import { initializeApp } from 'firebase/app'
import { getFirestore, doc, setDoc } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCVNus38wO2R9K7zPV2I7EcQPB0Tiuuizg",
  authDomain: "localgourmet-f060b.firebaseapp.com",
  projectId: "localgourmet-f060b",
  storageBucket: "localgourmet-f060b.firebasestorage.app",
  messagingSenderId: "1095974682934",
  appId: "1:1095974682934:web:67e7eb76104460ff3d3397",
  measurementId: "G-CWJ8BJZ23P"
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const menuItems = [
  // === PIZZAS ===
  {
    id: "pizza-margherita",
    name: "Margherita Pizza",
    category: "pizza",
    description: "Fresh mozzarella, San Marzano tomato sauce, fragrant basil on a crispy thin crust.",
    longDescription: "Our signature Margherita features hand-pulled mozzarella, vine-ripened San Marzano tomatoes slow-cooked into a rich sauce, and aromatic fresh basil leaves. Baked in our stone oven at 800°F for the perfect char.",
    price: 12.99,
    sizes: { small: 9.99, medium: 12.99, large: 15.99 },
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&h=400&fit=crop",
    featured: true,
    popular: true
  },
  {
    id: "pizza-pepperoni",
    name: "Pepperoni Pizza",
    category: "pizza",
    description: "Classic pepperoni with mozzarella cheese and our signature house tomato sauce.",
    longDescription: "Loaded with premium cup-and-char pepperoni that crisps up perfectly in the oven. Paired with whole-milk mozzarella and our house-made tomato sauce on a hand-stretched dough.",
    price: 14.99,
    sizes: { small: 11.99, medium: 14.99, large: 17.99 },
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },
  {
    id: "pizza-bbq-chicken",
    name: "BBQ Chicken Pizza",
    category: "pizza",
    description: "Grilled chicken, red onions, cilantro, and smoky BBQ sauce with mozzarella.",
    longDescription: "Tender grilled chicken breast tossed in our house-made smoky BBQ sauce, layered with thinly sliced red onions, fresh cilantro, and a blend of mozzarella and smoked gouda. A fan favorite.",
    price: 15.99,
    sizes: { small: 12.99, medium: 15.99, large: 18.99 },
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop",
    featured: true,
    popular: true
  },
  {
    id: "pizza-veggie",
    name: "Garden Veggie Pizza",
    category: "pizza",
    description: "Bell peppers, mushrooms, olives, red onions, and fresh tomatoes on garlic sauce.",
    longDescription: "A rainbow of fresh vegetables — roasted bell peppers, sauteed mushrooms, Kalamata olives, red onions, and ripe cherry tomatoes — all atop a roasted garlic cream sauce base.",
    price: 13.99,
    sizes: { small: 10.99, medium: 13.99, large: 16.99 },
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },
  {
    id: "pizza-hawaiian",
    name: "Hawaiian Pizza",
    category: "pizza",
    description: "Smoky ham, sweet pineapple chunks, mozzarella, and tangy tomato sauce.",
    longDescription: "Love it or debate it — our Hawaiian features thick-cut smoky ham and juicy caramelized pineapple chunks on a bed of melted mozzarella with our classic tomato sauce.",
    price: 14.49,
    sizes: { small: 11.49, medium: 14.49, large: 17.49 },
    image: "https://images.unsplash.com/photo-1565299585581-5c7689800e4b?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },

  // === BURGERS ===
  {
    id: "burger-classic",
    name: "Classic Smash Burger",
    category: "burger",
    description: "Double-smashed beef patties, American cheese, lettuce, tomato, and special sauce.",
    longDescription: "Two 1/4 lb beef patties smashed thin on a screaming-hot griddle for maximum crust. Topped with melted American cheese, crisp lettuce, ripe tomato, and our secret-recipe special sauce on a toasted potato bun.",
    price: 10.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
    featured: true,
    popular: true
  },
  {
    id: "burger-bacon",
    name: "Bacon Deluxe Burger",
    category: "burger",
    description: "Crispy bacon, cheddar cheese, caramelized onions, and smoky mayo on a brioche bun.",
    longDescription: "A tower of flavor — thick-cut applewood-smoked bacon, sharp aged cheddar, slow-caramelized onions, and our house-smoked chipotle mayo. Served on a buttery toasted brioche bun.",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&h=400&fit=crop",
    featured: true,
    popular: true
  },
  {
    id: "burger-mushroom",
    name: "Mushroom Swiss Burger",
    category: "burger",
    description: "Sauteed mushrooms, melted Swiss cheese, garlic aioli on a toasted sesame bun.",
    longDescription: "Earthy sauteed cremini and shiitake mushrooms with rich melted Swiss cheese and a roasted garlic aioli. Served on a toasted sesame seed bun with arugula.",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee15d?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },
  {
    id: "burger-veggie",
    name: "Veggie Bean Burger",
    category: "burger",
    description: "House-made black bean patty, avocado, sprouts, and chipotle lime dressing.",
    longDescription: "Our house-made black bean and roasted corn patty is seasoned with cumin and smoked paprika. Topped with fresh avocado slices, crunchy sprouts, and a zesty chipotle lime dressing.",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1520072959219-c595e6cdc07a?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },
  {
    id: "burger-spicy-jalapeño",
    name: "Spicy Jalapeño Burger",
    category: "burger",
    description: "Pepper jack cheese, fresh jalapeños, spicy sriracha mayo, and crispy onion strings.",
    longDescription: "For heat seekers — a juicy beef patty with melted pepper jack cheese, fresh and pickled jalapeños, our house sriracha mayo, and crispy fried onion strings. Bring on the fire.",
    price: 12.49,
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },

  // === SIDES ===
  {
    id: "sides-fries",
    name: "Classic French Fries",
    category: "sides",
    description: "Golden, crispy, hand-cut fries seasoned with sea salt.",
    longDescription: "Hand-cut from whole Russet potatoes, double-fried for maximum crunch, and finished with flaky sea salt. Served with ketchup on the side.",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop",
    featured: false,
    popular: true
  },
  {
    id: "sides-onion-rings",
    name: "Crispy Onion Rings",
    category: "sides",
    description: "Thick-cut sweet onions in a crunchy buttermilk batter.",
    longDescription: "Sweet Vidalia onions sliced thick, dipped in seasoned buttermilk batter, and fried to a perfect golden crunch. Served with our tangy ranch dipping sauce.",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },
  {
    id: "sides-wings",
    name: "Buffalo Wings",
    category: "sides",
    description: "6 crispy chicken wings tossed in your choice of buffalo or BBQ sauce.",
    longDescription: "Six jumbo chicken wings, fried until perfectly crispy, then tossed in your choice of classic buffalo hot sauce or our sweet & smoky BBQ glaze. Served with celery sticks and blue cheese dressing.",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1608039829572-bbe50b703940?w=600&h=400&fit=crop",
    featured: true,
    popular: true
  },
  {
    id: "sides-mozzarella-sticks",
    name: "Mozzarella Sticks",
    category: "sides",
    description: "Breaded mozzarella sticks with warm marinara dipping sauce.",
    longDescription: "Premium whole-milk mozzarella, coated in seasoned Italian breadcrumbs, fried until the outside is crispy and the inside is perfectly melty. Served with our house marinara.",
    price: 7.49,
    image: "https://images.unsplash.com/photo-1548340748-6d2b7d7da280?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },
  {
    id: "sides-garlic-bread",
    name: "Garlic Bread",
    category: "sides",
    description: "Toasted ciabatta with roasted garlic butter and fresh parsley.",
    longDescription: "Thick-sliced ciabatta bread slathered with our house-made roasted garlic and herb butter, then toasted until golden and crispy. Sprinkled with fresh parsley and parmesan.",
    price: 4.49,
    image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },
  {
    id: "sides-caesar-salad",
    name: "Caesar Salad",
    category: "sides",
    description: "Crisp romaine, shaved parmesan, croutons, and creamy Caesar dressing.",
    longDescription: "Crisp hearts of romaine tossed in our house-made Caesar dressing with freshly shaved Parmigiano-Reggiano, garlic croutons, and a squeeze of lemon.",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde8?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },

  // === DRINKS ===
  {
    id: "drinks-cola",
    name: "Classic Cola",
    category: "drinks",
    description: "Ice-cold classic cola served in a chilled glass.",
    longDescription: "A perfectly chilled classic cola with plenty of ice. The timeless companion to any burger or pizza.",
    price: 2.49,
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },
  {
    id: "drinks-lemonade",
    name: "Fresh-Squeezed Lemonade",
    category: "drinks",
    description: "House-made lemonade with real lemons and a hint of mint.",
    longDescription: "Made fresh daily with hand-squeezed lemons, pure cane sugar, and a sprig of fresh mint. Refreshingly tart and perfectly sweet.",
    price: 3.99,
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&h=400&fit=crop",
    featured: true,
    popular: true
  },
  {
    id: "drinks-milkshake",
    name: "Vanilla Milkshake",
    category: "drinks",
    description: "Thick and creamy milkshake made with real vanilla bean ice cream.",
    longDescription: "Hand-spun with premium vanilla bean ice cream and whole milk until thick and creamy. Topped with whipped cream and a cherry.",
    price: 5.99,
    sizes: { small: 4.49, medium: 5.99, large: 7.49 },
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },
  {
    id: "drinks-iced-tea",
    name: "Sweet Iced Tea",
    category: "drinks",
    description: "Southern-style sweet iced tea brewed fresh daily.",
    longDescription: "Our Southern-style sweet tea is brewed with premium black tea leaves and sweetened with pure cane sugar while still warm. Served over ice with a lemon wedge.",
    price: 2.99,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&h=400&fit=crop",
    featured: false,
    popular: false
  },
]

async function seed() {
  console.log("Seeding Firestore with menu items...")

  for (const item of menuItems) {
    const { id, ...data } = item
    await setDoc(doc(db, "menuItems", id), data)
    console.log(`  Added: ${item.name}`)
  }

  console.log("\nDone! All menu items seeded successfully.")
  console.log("Remember to set Firestore rules back to read-only.")
  process.exit(0)
}

seed().catch((err) => {
  console.error("Seed failed:", err)
  process.exit(1)
})
