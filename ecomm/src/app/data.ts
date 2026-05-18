export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
}
export const productsData: Product[] = [
    {
        id: 1,
        name: "Dress",
        description: "Stylish and elegant design for any occasion.",
        price: 99.99,
        imageUrl: "https://img.magnific.com/free-photo/young-woman-beautiful-red-dress_1303-17506.jpg"
    },
    {
        id: 2,
        name: "Shirt",
        description: "Classic and versatile shirt for everyday wear.",
        price: 49.99,
        imageUrl: "https://static.cilory.com/681030-thickbox_default/pink-cotton-poplin-hi-low-casual-long-shirt.jpg"
    },
    {
        id: 3,
        name: "Pants",
        description: "Comfortable and stylish pants for any occasion.",
        price: 79.99,
        imageUrl: "https://media.istockphoto.com/id/2161896286/photo/confident-businesswoman-posing-in-modern-office-wearing-trendy-outfit.jpg?s=612x612&w=0&k=20&c=DYQh5vHao8dmOAmdFIPbIeHNBKL5Uyv7U1Kzj0mevzo="
    },
];