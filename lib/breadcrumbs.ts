import { NavLinks } from "@/const/navlinks";
import type { BreadcrumbItem } from "@/components/breadcrumb";
import { getProductPath } from "@/lib/product-url";

type MenuItem = {
  name?: string;
  title?: string;
  link?: string;
};

type Submenu = {
  name?: string;
  link?: string;
  items?: MenuItem[];
};

type NavGroup = {
  name: string;
  link?: string;
  submenu?: Submenu[];
};

type ProductCategoryForBreadcrumb = {
  name?: string;
  slug?: string;
  uri?: string;
};

type ProductForBreadcrumb = {
  name?: string;
  slug?: string;
  productCategories?: { nodes?: ProductCategoryForBreadcrumb[] } | null;
};

const normalizeLink = (link?: string) => (link || "").replace(/\/+$/, "");

const humanizeSlug = (slug: string) =>
  decodeURIComponent(slug)
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const productsCrumb: BreadcrumbItem = { label: "Products", href: "/products" };
const categoryCrumb: BreadcrumbItem = { label: "Category", href: "/products" };

function getCategoryTrail(slug: string): BreadcrumbItem[] {
  const target = normalizeLink(`/category/${slug}`);

  for (const group of NavLinks as NavGroup[]) {
    if (normalizeLink(group.link) === target) {
      return [{ label: group.name, href: group.link || "/products" }];
    }

    for (const submenu of group.submenu || []) {
      if (normalizeLink(submenu.link) === target) {
        return [
          {
            label: submenu.name || "Category",
            href: submenu.link || "/products",
          },
        ];
      }

      for (const item of submenu.items || []) {
        if (normalizeLink(item.link) === target) {
          const crumbs: BreadcrumbItem[] = [
            {
              label: submenu.name || "Category",
              href: submenu.link || "/products",
            },
          ];

          const itemLabel = item.title || item.name || "Category";
          const itemHref = item.link || `/category/${slug}`;
          if (normalizeLink(itemHref) !== normalizeLink(submenu.link)) {
            crumbs.push({ label: itemLabel, href: itemHref });
          }

          return crumbs;
        }
      }
    }
  }

  return [];
}

/**
 * Builds the trail for /category/[slug] as:
 * Home > Products > Category > [Category] > [Sub Category]
 */
export function getCategoryBreadcrumbs(
  slug: string,
  fallbackName?: string
): BreadcrumbItem[] {
  const trail = getCategoryTrail(slug);

  if (trail.length > 0) {
    return [productsCrumb, categoryCrumb, ...trail];
  }

  return [
    productsCrumb,
    categoryCrumb,
    {
      label: fallbackName || humanizeSlug(slug),
      href: `/category/${slug}`,
    },
  ];
}

/**
 * Builds the trail for product detail pages as:
 * Home > Products > Category > [Category] > [Sub Category] > [Product]
 */
export function getProductBreadcrumbs(
  product: ProductForBreadcrumb
): BreadcrumbItem[] {
  const categories = product?.productCategories?.nodes || [];

  let categoryTrail: BreadcrumbItem[] = [];
  for (const category of categories) {
    if (!category?.slug) continue;
    const trail = getCategoryTrail(category.slug);
    if (trail.length > 0) {
      categoryTrail = trail;
      break;
    }
    if (categoryTrail.length === 0) {
      categoryTrail = [
        {
          label: category.name || humanizeSlug(category.slug),
          href: `/category/${category.slug}`,
        },
      ];
    }
  }

  return [
    productsCrumb,
    categoryCrumb,
    ...categoryTrail,
    {
      label:
        product?.name ||
        (product?.slug ? humanizeSlug(product.slug) : "Product"),
      href: getProductPath(product?.slug),
    },
  ];
}
