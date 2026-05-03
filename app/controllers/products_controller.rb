class ProductsController < ApplicationController
  VALID_PRODUCTS = %w[alfalfa sorgo pasturas cultivos maiz girasol].freeze

  SEO = {
    "alfalfa" => {
      title:       "Alfalfa | Zinma Seeds — Variedades GL6 a GL9",
      description: "Descubrí las variedades de alfalfa de Zinma Seeds: Hybriforce, Alphatec y Magna en grupos de latencia 6 a 9. Alta producción de forraje con genética elite."
    },
    "sorgo" => {
      title:       "Sorgo | Zinma Seeds — Sorgos Forrajeros y Graníferos",
      description: "Variedades de sorgo de Zinma Seeds seleccionadas por rendimiento, adaptabilidad y resistencia. Ideales para sistemas ganaderos y agrícolas."
    },
    "pasturas" => {
      title:       "Pasturas | Zinma Seeds — Gramíneas y Forrajeras Perennes",
      description: "Rye grasses, festucas y gramíneas perennes de Zinma Seeds. Soluciones forrajeras de alto rendimiento para sistemas pastoriles."
    },
    "cultivos" => {
      title:       "Cultivos de Servicio | Zinma Seeds",
      description: "Cultivos de servicio de Zinma Seeds: triticale, avena y especies de cobertura para optimizar la rotación y la salud del suelo."
    },
    "maiz" => {
      title:       "Maíz | Zinma Seeds",
      description: "Variedades de maíz de Zinma Seeds con genética de alto rendimiento para los principales ambientes productivos."
    },
    "girasol" => {
      title:       "Girasol | Zinma Seeds",
      description: "Variedades de girasol de Zinma Seeds con excelente perfil sanitario y adaptación a distintos ambientes."
    }
  }.freeze

  def show
    @product = params[:slug]
    redirect_to root_path and return unless VALID_PRODUCTS.include?(@product)

    seo = SEO[@product]
    @title            = seo[:title]
    @meta_description = seo[:description]
    @canonical_url    = "https://www.zinmaseeds.com/#{I18n.locale}/products/#{@product}"
  end
end
