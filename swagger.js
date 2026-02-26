import swaggerJSDoc from "swagger-jsdoc";
const option = {
  definition:{
    openapi:"3.0.0",
    info:{
      title:"Expends tracker",
      version:"1.0.0",
      description:'Cykdayjylary hasaplayan API'
    },
    components:{
      securitySchemes:{
        bearerAuth:{
          type:'http',
          scheme:"bearer",
          bearerFormat:"JWT"
        }
      }
    },
    security:[
      {
        bearerAuth : [],
      }
    ],

    servers:[
      {
        url:'http://localhost:3000'
      },
    ],
  },
  apis:["./routes/*.js"],
}


export const swaggerDoc = swaggerJSDoc(option)