Rails.application.routes.draw do
  devise_for :users
  authenticate :user do
    mount Avo::Engine, at: Avo.configuration.root_path
  end
  constraints(host: 'zinmaseeds-app.herokuapp.com') do
    match '*path', to: redirect { |_p, request| "https://zinmaseeds.com#{request.fullpath}" }, via: :all, status: :moved_permanently
  end
  get 'send/index'
  get '/404', to: 'errors#error404'
  # devise_for :users, skip: [:registrations]
  resources :users, except: [:new, :create]

  scope '(:locale)', locale: /#{I18n.available_locales.join("|")}/ do
    resources :products, only: [:show], param: :slug
    get 'products', to: redirect { |p, r| "/#{p[:locale]}/products/alfalfa".delete_prefix("//") }

    get 'about-us', to: 'pages#aboutus', as: :about_us
    get 'servicios/programa-de-mejoramiento', to: 'pages#alfalfa_programa', as: :programa_mejoramiento
    get 'servicios/programa-de-mejoramiento-sorgo', to: 'pages#sorgo_programa', as: :sorgo_programa
    # get 'contact', to: 'pages#contact', as: :contact
    resources :contacts, only: [ :create]
    get 'contact', to: 'contacts#new', as: :contact
    get 'contacts/message'
    resources :contacts, only: [:create, :new]
    root 'pages#home'
  end
end
