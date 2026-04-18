import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminLogin = process.env.ADMIN_LOGIN ?? "admin";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin12345";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { login: adminLogin },
    update: { passwordHash },
    create: { login: adminLogin, passwordHash },
  });

  const shrimp = await prisma.category.upsert({
    where: { slug: "shrimps" },
    update: { title: "Креветки" },
    create: { title: "Креветки", slug: "shrimps" },
  });

  const crayfish = await prisma.category.upsert({
    where: { slug: "crayfish" },
    update: { title: "Раки" },
    create: { title: "Раки", slug: "crayfish" },
  });

  const bannersCount = await prisma.banner.count();
  if (bannersCount === 0) {
    await prisma.banner.create({
      data: {
        title: "Свежие морепродукты с доставкой за 1-2 часа",
        subtitle: "Черноморская рыба • Креветки • Раки • Мидии",
        imageUrl:
          "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1400&q=80",
        ctaText: "Смотреть каталог",
        ctaLink: "/",
        active: true,
      },
    });
  }

  const productsCount = await prisma.product.count();
  if (productsCount === 0) {
    await prisma.product.createMany({
      data: [
        {
          title: "Креветки",
          description: "Очищенные охлажденные креветки.",
          imageUrl:
            "https://images.unsplash.com/photo-1565680018434-b513d0d6f6f7?auto=format&fit=crop&w=900&q=80",
          weightGram: 1000,
          price: 1400,
          categoryId: shrimp.id,
        },
        {
          title: "Раки",
          description: "Крупные раки, отварные.",
          imageUrl:
            "https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?auto=format&fit=crop&w=900&q=80",
          weightGram: 1000,
          price: 1600,
          categoryId: crayfish.id,
        },
      ],
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
