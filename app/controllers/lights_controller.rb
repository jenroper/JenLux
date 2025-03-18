class LightsController < ApplicationController
    def index
        response = get_lights

        render json: response, status: 200
    end

    private

    def get_lights
        HueBridgeService.new.get_lights
    end
end