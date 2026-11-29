function ProductCard({name, gene, type, price}) {
    return (
        <article className="p-6 border border-gray-200 rounded-lg">
            <p className="text-sm text-teal-700">{type}</p>
            <h2 className="text-lg font-bold">{name}</h2>
            <p className="text-gray-700">Gene: {gene}</p>
            <p className="font-bold">${price}</p>
        </article>
    );
}

export default ProductCard