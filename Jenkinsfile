pipeline {
 agent any

 stages {

  stage('Clone') {
   steps {
    echo "Code already present"
   }
  }

  stage('Build Docker Image') {
   steps {
    sh 'docker build -t devops-app .'
   }
  }

  stage('Run Container') {
   steps {
    sh 'docker run -d -p 3000:3000 devops-app'
   }
  }

 }
}
