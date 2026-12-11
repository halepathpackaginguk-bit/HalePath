import { gql } from "@apollo/client";
import client from "./apollo-client";
import { getProductPath } from "./product-url";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.halepathpackaging.com";

interface Post {
  slug: string;
  modified: string;
}

interface Product {
  slug: string;
  modified?: string;
  date?: string;
}

interface ProductCategory {
  slug: string;
  name: string;
}

interface Page {
  slug: string;
  modified: string;
}

export interface SitemapUrl {
  url: string;
  lastModified?: Date | string;
  changeFrequency?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
}

// GraphQL queries
const GET_POSTS = gql`
  query GetPosts($first: Int!, $after: String) {
    posts(first: $first, after: $after, where: { status: PUBLISH }) {
      nodes {
        slug
        modified
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

const GET_PRODUCTS = gql`
  query GetProducts($first: Int!, $after: String) {
    products(first: $first, after: $after) {
      nodes {
        slug

        ... on SimpleProduct {
          date
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

const GET_PRODUCT_CATEGORIES = gql`
  query GetProductCategories($first: Int!, $after: String) {
    productCategories(first: $first, after: $after) {
      nodes {
        slug
        name
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

const GET_PAGES = gql`
  query GetPages($first: Int!, $after: String) {
    pages(first: $first, after: $after, where: { status: PUBLISH }) {
      nodes {
        slug
        modified
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

interface PageInfo {
  hasNextPage: boolean;
  endCursor: string | null;
}

interface Connection<T> {
  nodes: T[];
  pageInfo: PageInfo;
}

// WPGraphQL caps each request, so page through the connections to get everything.
const PAGE_SIZE = 100;

async function paginate<T>(
  fetchPage: (after: string | null) => Promise<Connection<T> | undefined>,
): Promise<T[]> {
  const all: T[] = [];
  let after: string | null = null;
  let hasNextPage = true;

  while (hasNextPage) {
    const connection = await fetchPage(after);
    if (!connection?.nodes?.length) break;

    all.push(...connection.nodes);
    hasNextPage = connection.pageInfo?.hasNextPage ?? false;
    after = connection.pageInfo?.endCursor ?? null;
  }

  return all;
}

async function fetchPostsPage(
  after: string | null,
): Promise<Connection<Post> | undefined> {
  const { data }: { data?: { posts: Connection<Post> } } = await client.query<
    { posts: Connection<Post> },
    { first: number; after: string | null }
  >({
    query: GET_POSTS,
    variables: { first: PAGE_SIZE, after },
    fetchPolicy: "no-cache",
  });

  return data?.posts;
}

async function fetchProductsPage(
  after: string | null,
): Promise<Connection<Product> | undefined> {
  const { data }: { data?: { products: Connection<Product> } } =
    await client.query<
      { products: Connection<Product> },
      { first: number; after: string | null }
    >({
      query: GET_PRODUCTS,
      variables: { first: PAGE_SIZE, after },
      fetchPolicy: "no-cache",
    });

  return data?.products;
}

async function fetchProductCategoriesPage(
  after: string | null,
): Promise<Connection<ProductCategory> | undefined> {
  const { data }: { data?: { productCategories: Connection<ProductCategory> } } =
    await client.query<
      { productCategories: Connection<ProductCategory> },
      { first: number; after: string | null }
    >({
      query: GET_PRODUCT_CATEGORIES,
      variables: { first: PAGE_SIZE, after },
      fetchPolicy: "no-cache",
    });

  return data?.productCategories;
}

async function fetchPagesPage(
  after: string | null,
): Promise<Connection<Page> | undefined> {
  const { data }: { data?: { pages: Connection<Page> } } = await client.query<
    { pages: Connection<Page> },
    { first: number; after: string | null }
  >({
    query: GET_PAGES,
    variables: { first: PAGE_SIZE, after },
    fetchPolicy: "no-cache",
  });

  return data?.pages;
}

export async function fetchDynamicUrls(): Promise<SitemapUrl[]> {
  try {
    console.log("Fetching dynamic URLs from WordPress...");

    const [posts, products, productCategories, pages] = await Promise.all([
      paginate(fetchPostsPage),
      paginate(fetchProductsPage),
      paginate(fetchProductCategoriesPage),
      paginate(fetchPagesPage),
    ]);

    const urls: SitemapUrl[] = [];
    const today = new Date(); // Today's date for categories

    // Add blog posts
    console.log(`Found ${posts.length} posts`);
    posts.forEach((post: Post) => {
      if (post.slug) {
        urls.push({
          url: `${SITE_URL}/blog/${post.slug}`,
          lastModified: post.modified || today,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    });

    // Add products
    console.log(`Found ${products.length} products`);
    products.forEach((product: Product) => {
      if (product.slug) {
        urls.push({
          url: `${SITE_URL}${getProductPath(product.slug)}`,
          lastModified: product.modified || product.date || today,
          changeFrequency: "daily",
          priority: 0.8,
        });
      }
    });

    // Add product categories - using today's date
    console.log(`Found ${productCategories.length} product categories`);
    productCategories.forEach((category: ProductCategory) => {
      if (category.slug) {
        urls.push({
          url: `${SITE_URL}/category/${category.slug}`,
          lastModified: today, // Categories don't have dates, using today's date
          changeFrequency: "weekly",
          priority: 0.6,
        });
      }
    });

    // Add pages
    console.log(`Found ${pages.length} pages`);
    pages.forEach((page: Page) => {
      if (page.slug && page.slug !== "home") {
        urls.push({
          url: `${SITE_URL}/${page.slug}`,
          lastModified: page.modified || today,
          changeFrequency: "monthly",
          priority: 0.5,
        });
      }
    });

    console.log(`✅ Total dynamic URLs generated: ${urls.length}`);
    return urls;
  } catch (error) {
    console.error("Error fetching data for sitemap:", error);
    return [];
  }
}

export function getStaticRoutes(): SitemapUrl[] {
  const today = new Date();
  
  return [
    {
      url: SITE_URL,
      lastModified: today,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about-us`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/contact-us`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/shop`,
      lastModified: today,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: today,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];
}