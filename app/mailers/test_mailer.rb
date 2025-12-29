class TestMailer < ApplicationMailer
  def sample_email
    mail(to: 'info@zinmaseeds.com', subject: 'Prueba de configuración', body: '¡Hola! Este es un correo de prueba desde Rails.')
  end
end
