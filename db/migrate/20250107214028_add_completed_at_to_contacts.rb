class AddCompletedAtToContacts < ActiveRecord::Migration[7.1]
  def change
    add_column :contacts, :completed_at, :datetime
  end
end
