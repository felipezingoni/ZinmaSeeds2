class Contact < ApplicationRecord
  validates :name, presence: true
  validates :last_name, presence: true
  validates :email, presence: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :message, presence: true

  # Scope para contactos creados hoy
  scope :created_today, -> { where("created_at >= ?", Time.zone.now.beginning_of_day) }

  # Scope para contactos de la última semana
  scope :created_last_week, -> { where("created_at >= ?", 1.week.ago) }

  # Scope para contactos incompletos (necesitarás un campo adicional)
  scope :not_completed, -> { where(completed_at: nil) }

  # Scope para contactos completados (necesitarás un campo adicional)
  scope :completed, -> { where.not(completed_at: nil) }


end
