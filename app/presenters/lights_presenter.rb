class LightsPresenter
  def initialize(lights)
    @lights = lights.with_indifferent_access
  end

  def present
    # binding.pry
    {
      errors: @lights[:errors],
      data: formatted_data(@lights[:data])
    }.as_json
  end

  # for debugging
  def present_raw
    @lights.as_json
  end

  private

  def formatted_data(data)
    data.select { |item| item.has_key?(:id_v1) && item[:id_v1].include?('lights') }.map do |light|
      {
        id: light[:id],
        id_v1: light[:id_v1],
        metadata: light[:metadata],
        services: light[:services].select { |service| service[:rtype] == 'light' }
      }
    end
  end
end
