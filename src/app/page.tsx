import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import styles from './page.module.css'; // For specific media query logic

export default function HomePage() {
  return (
    <>
      {/* Skip link for accessibility */}
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>

      <header className="bg-gray-900 text-white py-4 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex-shrink-0">
            <Image
              src="/placeholder.svg?height=40&width=120"
              alt="Company Logo"
              width={120}
              height={40}
              priority
            />
          </div>
          <input type="checkbox" id="menu-toggle" className={styles.menuToggle} aria-controls="main-navigation" aria-expanded="false" />
          <label htmlFor="menu-toggle" className={styles.hamburger} aria-label="Toggle navigation menu">
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
          </label>
          <nav className={styles.nav} id="main-navigation">
            <ul className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0">
              <li><Link href="#" className="block px-4 py-2 rounded-md hover:bg-gray-700 transition-colors duration-200">Home</Link></li>
              <li><Link href="#" className="block px-4 py-2 rounded-md hover:bg-gray-700 transition-colors duration-200">Products</Link></li>
              <li><Link href="#" className="block px-4 py-2 rounded-md hover:bg-gray-700 transition-colors duration-200">Services</Link></li>
              <li><Link href="#" className="block px-4 py-2 rounded-md hover:bg-gray-700 transition-colors duration-200">About Us</Link></li>
              <li><Link href="#" className="block px-4 py-2 rounded-md hover:bg-gray-700 transition-colors duration-200">Contact</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" className={`${styles.main} max-w-7xl mx-auto px-4 py-8 grid gap-8`}>
        <aside className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">Categories</h2>
          <ul className="space-y-2">
            <li><Link href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-200">Category 1</Link></li>
            <li><Link href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-200">Category 2</Link></li>
            <li><Link href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-200">Category 3</Link></li>
            <li><Link href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-200">Category 4</Link></li>
          </ul>
          <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-4 border-b pb-2">Recent Posts</h2>
          <ul className="space-y-2">
            <li><Link href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-200">Post Title One</Link></li>
            <li><Link href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-200">Post Title Two</Link></li>
            <li><Link href="#" className="text-blue-600 hover:text-blue-800 transition-colors duration-200">Post Title Three</Link></li>
          </ul>
        </aside>

        <section className="bg-white p-6 rounded-lg shadow-md">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Welcome to Our Responsive Website</h1>
          <p className="text-gray-700 mb-6 leading-relaxed">
            This page demonstrates how to make a desktop-first layout mobile-friendly using CSS media queries,
            enhanced with modern UI/UX. Observe how the navigation, content columns, and data tables adapt to different screen sizes.
          </p>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <Card className="flex flex-col items-center text-center">
              <CardHeader className="p-0">
                <Image
                  src="/placeholder.svg?height=180&width=280"
                  alt="Product Alpha"
                  width={280}
                  height={180}
                  className="rounded-t-lg object-cover w-full"
                />
              </CardHeader>
              <CardContent className="p-4 flex-grow">
                <CardTitle className="text-xl font-semibold mb-2">Product Alpha</CardTitle>
                <CardDescription className="text-gray-600">A fantastic product that will change your life.</CardDescription>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button>Learn More</Button>
              </CardFooter>
            </Card>
            <Card className="flex flex-col items-center text-center">
              <CardHeader className="p-0">
                <Image
                  src="/placeholder.svg?height=180&width=280"
                  alt="Product Beta"
                  width={280}
                  height={180}
                  className="rounded-t-lg object-cover w-full"
                />
              </CardHeader>
              <CardContent className="p-4 flex-grow">
                <CardTitle className="text-xl font-semibold mb-2">Product Beta</CardTitle>
                <CardDescription className="text-gray-600">Experience innovation with this cutting-edge solution.</CardDescription>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button>Learn More</Button>
              </CardFooter>
            </Card>
            <Card className="flex flex-col items-center text-center">
              <CardHeader className="p-0">
                <Image
                  src="/placeholder.svg?height=180&width=280"
                  alt="Product Gamma"
                  width={280}
                  height={180}
                  className="rounded-t-lg object-cover w-full"
                />
              </CardHeader>
              <CardContent className="p-4 flex-grow">
                <CardTitle className="text-xl font-semibold mb-2">Product Gamma</CardTitle>
                <CardDescription className="text-gray-600">Simplicity meets power in this elegant design.</CardDescription>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button>Learn More</Button>
              </CardFooter>
            </Card>
          </div>

          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Recent Orders</h2>
          <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#1001</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Alice Smith</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Product Alpha</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">2</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">Shipped</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">2024-07-20</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#1002</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Bob Johnson</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Product Beta</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600 font-semibold">Pending</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">2024-07-21</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#1003</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Charlie Brown</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Product Gamma</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">3</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 font-semibold">Delivered</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">2024-07-22</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#1004</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Diana Prince</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Product Alpha</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">1</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">Shipped</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">2024-07-23</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#1005</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Eve Adams</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Product Beta</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">2</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-yellow-600 font-semibold">Pending</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">2024-07-24</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white text-center py-6 mt-8 text-sm">
        <p>&copy; {new Date().getFullYear()} Responsive Website. All rights reserved.</p>
      </footer>
    </>
  );
}
