FROM openjdk:27-ea-jdk
WORKDIR /project-approval-backend
COPY target/project-approval-backend.jar /project-approval-backend.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/project-approval-backend.jar"]