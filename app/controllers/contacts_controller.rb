class ContactsController < ApplicationController
  def new
    @title = "Contáctanos | Zinma Seeds - Productor de Semillas Forrajeras"
    @meta_description = "Ponte en contacto con Zinma Seeds para consultas sobre nuestros productos de semillas forrajeras. Estamos aquí para ayudarte con alfalfa, sorgo, cultivos de servicios y más."
    @canonical_url = request.original_url
    @contact = Contact.new
  end

  def create
    @contact = Contact.new(contact_params)
    respond_to do |format|
      if @contact.save
        ContactMailer.with(contact: @contact).new_contact_email.deliver_now
        @contact.update(completed_at: Time.current)
        format.html { redirect_to root_path, notice: "Mensaje enviado correctamente" }
        format.json { render json: { success: true, message: "Mensaje enviado correctamente" }, status: :ok }
      else
        format.html { render :new }
        format.json { render json: { success: false, error: @contact.errors.full_messages.join(", ") }, status: :unprocessable_entity }
      end
    end
  end

  private

  def contact_params
    params.require(:contact).permit(:name, :last_name, :email, :phone, :message)
  end
end
