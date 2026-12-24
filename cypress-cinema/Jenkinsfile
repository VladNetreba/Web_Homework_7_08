pipeline {
    agent any

    stages {
        stage('Install dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Tests in Chrome') {
            parallel {
                stage('Admin - Chrome') {
                    steps {
                        bat 'npm run cy:admin -- --browser chrome'
                    }
                }
                stage('Client - Chrome') {
                    steps {
                        bat 'npm run cy:client -- --browser chrome'
                    }
                }
            }
        }

        stage('Tests in Edge') {
            parallel {
                stage('Admin - Edge') {
                    steps {
                        bat 'npm run cy:admin -- --browser edge'
                    }
                }
                stage('Client - Edge') {
                    steps {
                        bat 'npm run cy:client -- --browser edge'
                    }
                }
            }
        }

        stage('Tests in Electron') {
            parallel {
                stage('Admin - Electron') {
                    steps {
                        bat 'npm run cy:admin -- --browser electron'
                    }
                }
                stage('Client - Electron') {
                    steps {
                        bat 'npm run cy:client -- --browser electron'
                    }
                }
            }
        }
    }
}
