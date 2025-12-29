class ContactMailer < ApplicationMailer
  default from: 'info@zinmaseeds.com'

  def new_contact_email
    @contact = params[:contact]
    mail(to: 'info@zinmaseeds.com', subject: 'Mensaje de contacto desde zinmaseeds.com')
  end

end
