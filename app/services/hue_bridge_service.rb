class HueBridgeService
    def initialize
        @headers = {
            "Content-Type" => "application/json",
            "hue-application-key" => ENV["HUE_APPLICATION_KEY"]
        }
    end

    def get_lights
        base_uri = "#{ENV['HUE_BRIDGE_URL']}/clip/v2/resource/device"

        HTTParty.get(base_uri, headers: @headers, verify: false)
    end
end
