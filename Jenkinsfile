pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        timeout(time: 20, unit: 'MINUTES')
    }

    environment {
        COMPOSE_PROJECT_NAME = "dummy-webui-${env.BUILD_NUMBER}"
        SERVICE_NAME         = 'webui'
        READY_PATTERN        = 'Ready in'
        STARTUP_TIMEOUT_SEC  = '120'
    }

    stages {
        stage('Start WebUI') {
            steps {
                sh 'docker compose up -d --build'
            }
        }

        stage('Wait for WebUI to be ready') {
            steps {
                sh '''
                    deadline=$(( $(date +%s) + STARTUP_TIMEOUT_SEC ))
                    container_id=$(docker compose ps -q "$SERVICE_NAME")

                    while true; do
                        if docker compose logs "$SERVICE_NAME" 2>&1 | grep -q "$READY_PATTERN"; then
                            echo "WebUI started successfully:"
                            docker compose logs "$SERVICE_NAME"
                            break
                        fi

                        state=$(docker inspect -f '{{.State.Status}}' "$container_id" 2>/dev/null || echo "missing")
                        if [ "$state" != "running" ]; then
                            echo "WebUI container is '$state' before becoming ready."
                            docker compose logs "$SERVICE_NAME"
                            exit 1
                        fi

                        if [ "$(date +%s)" -ge "$deadline" ]; then
                            echo "Timed out after ${STARTUP_TIMEOUT_SEC}s waiting for '$READY_PATTERN'."
                            docker compose logs "$SERVICE_NAME"
                            exit 1
                        fi

                        sleep 2
                    done
                '''
            }
        }
    }

    post {
        always {
            sh 'docker compose down --volumes --remove-orphans --rmi local || true'
        }
    }
}
