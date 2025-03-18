# README

This is a skeleton framework for a webapp that will eventually interface with and automate Philips Hue lights connected to a Philips Hue Bridge. 

I built this using Ruby 3.4.1, Rails 8.0.1, and Yarn 1.22.22 

To run this yourself:
1. Clone the repository

2. In the `configs` folder, duplicate `application.example.yml` and rename the copy `application.yml`

3. Uncomment the keys in `application.yml` and replace with your own values.  You will need your bridge ip address and your application key.  Instructions for obtaining those can be found on the [Hue Developer site](https://developers.meethue.com/new-hue-api/).  You will need to create an account if you don't have one.

4. Run `bundle install`
5. Run `yarn install`
6. Start rails and webpack
