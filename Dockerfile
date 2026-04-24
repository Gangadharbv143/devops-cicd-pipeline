FROM node:18

WORKDIR /app

COPY app/ .

RUN npm install

CMD ["npm", "start"]FROM openjdk:11

COPY target/*.jar app.jar

ENTRYPOINT ["java","-jar","/app.jar"]
