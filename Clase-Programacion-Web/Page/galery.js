class GaleriaImagenes extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });

    }
    connectedCallback() {
        const elementos = [
            {
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs1OtM7dKWRBrkYKSSnldgGFOYJicEf-PpieXLBgTepd2TYEGWFViCaGKBv4Ei1BbvNiq7Fcr61tCbd26Exzgl0O0rsq2J6wE9KMSuNBU&s=10",
                    titulo: "Cachorro",
                    descripcion: "Descripción de la tarjeta"
            },

            {
                    src: "https://www.univision.com/api/image/x/us/estilo-de-vida/asi-se-vive-mejor-hogar/razas-de-perros-rottweiler",
                    titulo: "Rottweiler",
                    descripcion: "Descripción de la tarjeta"
            },
            {
                    src: "https://www.vitakraft.com/fileadmin/_processed_/1/3/csm_el_origen_del_perro_3cc21c0da1.jpg",
                    titulo: "Perro Lobo",
                    descripcion: "Descripción de la tarjeta"
            },

            {
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTg2k3WOwoTfhglp9E1U70MyXZ-EtcGnMZ28GheGxc_QqU9dMIcn8UA5xmvjIKCWYdrJmWxBp4vu_4IIk7TUdpRJXAwABDf9PU3DqX3w&s=10",
                    titulo: "shitzu",
                    descripcion: "Descripción de la tarjeta"
            },
            {
                    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfX05AiGFkp1hwNXp58RF2XwdHM61GFYWtFCiYNdrRhYPBrueWbWsSVqlmLJ3tuFEONepTWyyzu_l9BtmaGmMHGRn5xodxJyNb6Zda_w&s=10",
                    titulo: "shiba inu",
                    descripcion: "Descripción de la tarjeta"
            },

            {
                    src: "https://nutrisourcepetfoods.com/wp-content/uploads/2020/03/shutterstock_67901620-1000x600sfw-1.jpg",
                    titulo: "Gato",
                    descripcion: "Descripción de la tarjeta"
            },
            

        ]

        

        this.shadowRoot.innerHTML = `

        <style> 
            :host{
                display: block;
                padding: 20px;
            }
            .gallery{
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 25px;
            }
        
        
        </style>


         <div class="gallery">
            ${elementos.map((elemento) => `
                <mi-card
                        src="${elemento.src}" 
                        titulo="${elemento.titulo}" 
                        descripcion="${elemento.descripcion || ""}">
                </mi-card>
                



            `).join("")}
         </div>
        `;
    }
}
customElements.define("galeria-imagenes", GaleriaImagenes);