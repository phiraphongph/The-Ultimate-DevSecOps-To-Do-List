pipeline {
    agent any

    environment {
        // Define any environment variables here
        IMAGE_NAME = 'todo-app'
        IMAGE_TAG = "v${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out code...'
                git 'https://github.com/phiraphongph/The-Ultimate-DevSecOps-To-Do-List'
            }
        }


        stage('Build') {
            steps {
                echo 'Building...'
                sh 'echo "Building the application..."'
                sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ."
            }
        }

        stage('Test') {
            steps {
                echo 'Testing...'
                sh 'echo "Running tests..."'
            }
        }
        stage('Deploy') {
            steps {
                echo 'Deploying...'
                sh 'echo "Deploying the application..."'
                sh """
                    helm upgrade --install todo-app ./todo-chart \
                    --set image.repository=${IMAGE_NAME} \
                    --set image.tag=${IMAGE_TAG} \
                """
            }
        }
    }
}