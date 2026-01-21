 
	//constructeur avec calcul
	//ici les elements ne sont pas par defaut
	//mais nous le faisont entree a partir du console
	//etape1 sans boucle et 2eme sera avec boucle

	function Produit(titre,qte,prix){
		this.titre=titre
		this.qte=qte
		this.prix=prix
		this.total=function(){
			return this.qte*this.prix
		}
	}

	//etape2 avec boucle for
	//c'est pour nous permettre d'introduire plusieurs 
	//type de produits

	for (var i=0;  i<=3; i++) {

	
	const titre=prompt('Entre le titre')  
	const qte=prompt('Entre la quantite')  
	const prix=prompt('Entre le prix')
	const prod1=new Produit(titre,qte,prix)  
	console.log(`titre :${prod1.titre}`)
	console.log(`qte :${prod1.qte}`)
	console.log(`prix :${prod1.prix}`)
	console.log(`prix total :${prod1.total()}`)

	}

	//etape1 sans boucle
	// const titre=prompt('Entre le titre')  
	// const qte=prompt('Entre la quantite')  
	// const prix=prompt('Entre le prix') 
	// const prod1=new Produit(titre,qte,prix) 
	// console.log(`titre :${prod1.titre}`)
	// console.log(`qte :${prod1.qte}`)
	// console.log(`prix :${prod1.prix}`)
	// console.log(`prix total :${prod1.total()}`)

 

	 
 