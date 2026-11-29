import ProductCard from './components/ProductCard.jsx'

function Heading() {
  return(
    <main className="p-6">
      <header>
        <h1 className= "text-4xl font-bold text-teal-700">HelixLab Store</h1>
        <p className ="mt-2 text-lg text-gray-400">
          Research reagents for life-science labs
        </p>
     </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-1">
        <ProductCard name="TP53 Human Antibody" gene="TP53"
          type="Antibody" price={329} />
        <ProductCard name="BRCA1 cDNA Clone" gene="BRCA1"	
          type="cDNA Clone"	price={450} />
        <ProductCard name="EGFR Recombinant Protein"	gene="EGFR"
        	type="Protein"	price={289} />    
      </div>
    </main>
   
  );
}

export default Heading;