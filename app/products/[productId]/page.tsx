export default async function ProductDetails({
    params,
}:{
    params: Promise<{productId: string}>;
})  {
    const productId = (await params).productId;
    return <h1>This is the page about the product details.{productId}</h1>;
}