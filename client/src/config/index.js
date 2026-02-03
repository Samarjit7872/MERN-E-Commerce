import { icons } from "lucide-react"

export const registerFormControls = [
    {
        name : 'userName',
        label :' Username ',
        placeholder : ' Enter your user name ',
        componentType : 'input',
        type :'text',
    },

    {
        name : 'email',
        label :' Email ',
        placeholder : ' Enter your email ',
        componentType : 'input',
        type :'email',
    },

    {
        name : 'password',
        label :' password ',
        placeholder : ' Enter your password ',
        componentType : 'input',
        type :'password',
    },
]

export const loginFormControls = [
    

    {
        name : 'email',
        label :' Email ',
        placeholder : ' Enter your email ',
        componentType : 'input',
        type :'email',
    },

    {
        name : 'password',
        label :' password ',
        placeholder : ' Enter your password ',
        componentType : 'input',
        type :'password',
    },
]


export const addProductFormElements=[
    {

    label : "title",
    name : "title",
    componentType:"input",
    type: " text",
    placeholder: "Enter product Title",

} ,

{

    label : "description",
    name : "Description",
    componentType:"textarea",
   
    placeholder: "Enter product Description",

} ,
{

    label : "Category",
    name : "category",
    componentType:"select",
    options :[
        {id: "men", label:"Men"},
        {id: "women", label:"Women"},
        {id: "kids", label:"Kids"},
        {id: "accessories", label:"Accessories"},
        {id: "footwear", label:"FootWear"},
       
    ],

} ,
{

    label : "Brand",
    name : "brand",
    componentType:"select",
    options :[
        {id:"nike",label:"Nike"},
        {id:"adidas",label:"Adidas"},
        {id:"puma",label:"Puma"},
        {id:"levi",label:"Levi's"},
        {id:"zara",label:"Zara"},
        {id:"h&m",label:"H&M"},
    ],

} ,
{

    label : "Price",
    name : "price",
    componentType:"input",
    type: " number",
    placeholder: "Enter product Price",

} ,
{

    label : "Sale Price",
    name : "salePrice",
    componentType:"input",
    type: " number",
    placeholder: "Enter Sale Price(optional)",

} ,

{

    label : "Total Stock",
    name : "totalStock",
    componentType:"input",
    type: " number",
    placeholder: "Enter total stock",

} ,


];

export const shoppingViewHeaderMenuItems =[
    {
        id : 'home',
        label: 'Home',
        path : '/shop/home'
    },
    {
        id : 'products',
        label: 'Products',
        path : '/shop/listing'
    },
    {
        id:'men',
        label:'Men',
        path :'/shop/listing'
    },
    {
        id:'women',
        label:'Women',
        path :'/shop/listing'
    },
    {
        id:'kids',
        label:'Kids',
        path :'/shop/listing'
    },
    {
        id:'footwear',
        label:'Footwear',
        path :'/shop/listing'
    },
    {
        id:'accessories',
        label:'Accessories',
        path :'/shop/listing'
    },
    {
        id:'search',
        label:'Search',
        path :'/shop/search'
    }
];


export const categoryOptionsMap ={
    'men' : 'Men',
    'women' : 'Women',
    'kids' : 'Kids',
    'accesories': 'Accessories',
    'footwear' : 'Footwear'
}

export const brandOptionsMap ={
    nike : "Nike",
    adidas: "Adidas",
    puma : "Puma",
    levi : "Levi",
    zara : "Zara",
    "h&m" : "H&M",
}

export const filterOptions = {
    category : [
    
        {id:"men",label:"Men"},
        {id:"women",label:"Women"},
        {id:"kids",label:"Kids"},
        {id:"accessories",label:"Accessories"},
        {id:"footwear",label:"Footwear"},
    ], 
    brand : [
        {id:"nike",label:"Nike"},
        {id:"adidas",label:"Adidas"},
        {id:"puma",label:"Puma"},
        {id:"levis",label:"Levis"},
        {id:"zara",label:"Zara"},
        {id:"h&m",label:"H&M"},
    ]
};

export const sortOptions =[
    {id:"price-lowtohigh",label:"Price: Low to High"},
    {id:"price-hightolow",label:"Price: High to Low"},
    {id:"title-atoz",label:"Title: A to Z"},
    {id:"title-ztoa",label:"Title Z to A"},
];



export const addressFormControls =[

  {
     label : "Address",
     name: "address",
     componentType : "input",
     type :"text",
     placeholder :"Enter your Address",
  },

  {
     label : "City",
     name: "city",
     componentType : "input",
     type :"text",
     placeholder :"Enter your City",
  },

  {
     label : "Pincode",
     name: "pincode",
     componentType : "input",
     type :"text",
     placeholder :"Enter your Pincode",
  },

  {
     label : "Phone",
     name: "phone",
     componentType : "input",
     type :"text",
     placeholder :"Enter your Phone Number",
  },


  {
     label : "Notes",
     name: "notes",
     componentType : "input",
     type :"textarea",
     placeholder :"Enter your Additional Notes",
  }


]
