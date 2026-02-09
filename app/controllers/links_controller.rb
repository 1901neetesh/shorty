class LinksController < ApplicationController
  def create
    url = params[:original_url]

    unless url.start_with?("http://", "https://")
      url = "https://#{url}"
    end

    @link = Link.create!(
      original_url: url,
      short_code: SecureRandom.alphanumeric(6)
    )

    respond_to do |format|
      format.turbo_stream
      format.html { redirect_to root_path }
    end
  end

  def redirect
    link = Link.find_by!(short_code: params[:code])
    redirect_to link.original_url, allow_other_host: true
  end
end
