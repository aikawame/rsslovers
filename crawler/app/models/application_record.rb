# frozen_string_literal: true

# 基底アクティブレコード
class ApplicationRecord < ActiveYaml::Base
  set_root_path Rails.root.join('data')

  include ActiveHash::Associations
end
