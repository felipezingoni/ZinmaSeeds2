class Avo::Resources::Contact < Avo::BaseResource
  self.title = :name
  self.includes = []

  def fields
    field :id, as: :id
    field :name, as: :text
    field :email, as: :text
    field :message, as: :textarea
    field :created_at, as: :date_time
    field :updated_at, as: :date_time

  end
end
